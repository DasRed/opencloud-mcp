import FakeOpenCloud from '../FakeOpenCloud';
import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import OpenCloudAPIClient from '@/service/OpenCloudAPIClient';
import OpenCloudHTTPClient from '@/service/OpenCloudHTTPClient';
import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'vitest';

const SPACE = {id: 's$1', name: 'Marco', type: 'personal'};
const ROOT  = '/graph/v1.0/drives/s$1/root:';

describe('OpenCloudAPIClient', () => {
    let client: OpenCloudAPIClient;
    let fake: FakeOpenCloud;

    beforeEach(async () => {
        fake   = await new FakeOpenCloud().start();
        client = new OpenCloudAPIClient(new OpenCloudHTTPClient({appToken: 'x', url: fake.url, username: 'claude'}), 1000);
    });

    afterEach(async () => {
        await fake.close();
    });

    it('finds spaces by ID, name or as the personal one', async () => {
        fake.json('GET /graph/v1.0/me/drives', {value: [{driveType: 'project', id: 'p$1', name: 'Team'}, {driveType: 'project', id: 'p$2', name: 'Double'}, {driveType: 'project', id: 'p$3', name: 'double'}, {driveType: 'personal', id: 's$1', name: 'Marco'}]});

        assert.equal((await client.space.find()).id, 's$1');
        assert.equal((await client.space.find('team')).id, 'p$1');
        assert.equal((await client.space.find('p$2')).id, 'p$2');
        await assert.rejects(client.space.find('double'), /p\$2, p\$3/);
        await assert.rejects(client.space.find('nope'), OpenCloudExceptionInvalidInput);
    });

    it('never deletes a space that is not disabled', async () => {
        await assert.rejects(client.space.delete(SPACE), OpenCloudExceptionInvalidInput);
        assert.equal(fake.requests.length, 0);

        fake.on('DELETE /graph/v1.0/drives/s$1', (_request, response) => response.writeHead(204).end());
        await client.space.delete({...SPACE, disabled: true});
        assert.equal(fake.requests.at(-1)?.headers.purge, 'T');
    });

    it('does not replace a file without overwrite', async () => {
        fake.json(`GET ${ROOT}/a.txt`, {file: {mimeType: 'text/plain'}, id: 's$1!a', name: 'a.txt'});

        await assert.rejects(client.item.write(SPACE, {data: Buffer.from('x'), overwrite: false, path: 'a.txt'}), /exists already/);
        assert.equal(fake.requests.some((request) => request.method === 'PUT'), false);
    });

    it('does not take a server error for a missing file', async () => {
        fake.json(`GET ${ROOT}/a.txt`, {}, 500);

        await assert.rejects(client.item.write(SPACE, {data: Buffer.from('x'), overwrite: false, path: 'a.txt'}), /HTTP 500/);
        assert.equal(fake.requests.some((request) => request.method === 'PUT'), false);
    });

    it('creates missing folders and sets the modification time', async () => {
        let written = false;
        fake.on('MKCOL /dav/spaces/s$1/new', (_request, response) => response.writeHead(201).end());
        fake.on('PUT /dav/spaces/s$1/new/ä #.txt', (_request, response) => {
            written = true;
            response.writeHead(201).end();
        });
        fake.on(`GET ${ROOT}/new/ä #.txt`, (_request, response) => response.writeHead(written ? 200 : 404).end(JSON.stringify({file: {}, id: 's$1!b', name: 'ä #.txt', parentReference: {driveId: 's$1', path: '/new'}, size: 1})));

        const item = await client.item.write(SPACE, {data: Buffer.from('x'), modified: '2020-01-02T03:04:05Z', overwrite: false, path: 'new/ä #.txt'});

        assert.equal(item.path, 'new/ä #.txt');
        assert.equal(fake.requests.find((request) => request.method === 'PUT')?.headers['x-oc-mtime'], '1577934245');
    });

    it('moves into another space by copy and trash, and keeps the original if the copy fails', async () => {
        const options = {from: SPACE, overwrite: false, path: 'a.txt', target: 'a.txt', to: {...SPACE, id: 'p$1'}};

        fake.json('COPY /dav/spaces/s$1/a.txt', {}, 507);
        await assert.rejects(client.item.move(options));
        assert.equal(fake.requests.some((request) => request.method === 'DELETE'), false);

        fake.on('COPY /dav/spaces/s$1/a.txt', (_request, response) => response.writeHead(201).end());
        fake.on('DELETE /dav/spaces/s$1/a.txt', (_request, response) => response.writeHead(204).end());
        await client.item.move(options);
        assert.deepEqual(fake.requests.slice(-2).map((request) => request.method), ['COPY', 'DELETE']);
        assert.equal(fake.requests.at(-2)?.headers.destination, `${fake.url}/dav/spaces/p%241/a.txt`);
    });

    it('reads the trash and checks a key before it deletes', async () => {
        fake.on('PROPFIND /dav/spaces/trash-bin/s$1', (_request, response) => response.writeHead(207).end('<d:multistatus xmlns:d="DAV:" xmlns:oc="http://owncloud.org/ns">'
            + '<d:response><d:href>/dav/spaces/trash-bin/s$1/</d:href><d:propstat><d:prop><d:resourcetype><d:collection/></d:resourcetype></d:prop><d:status>HTTP/1.1 200 OK</d:status></d:propstat></d:response>'
            + '<d:response><d:href>/dav/spaces/trash-bin/s$1/k1</d:href><d:propstat><d:prop><oc:trashbin-original-location>a &amp; b/1.10</oc:trashbin-original-location><oc:trashbin-delete-timestamp>1577934245</oc:trashbin-delete-timestamp><d:getcontentlength>5</d:getcontentlength><d:resourcetype/></d:prop><d:status>HTTP/1.1 200 OK</d:status></d:propstat></d:response></d:multistatus>'));

        assert.deepEqual(await client.trash.getItems(SPACE), [{deleted: '2020-01-02T03:04:05.000Z', folder: undefined, key: 'k1', path: 'a & b/1.10', size: 5, space: 'Marco'}]);
        await assert.rejects(client.trash.delete(SPACE, 'k2'), OpenCloudExceptionInvalidInput);
        assert.equal(fake.requests.some((request) => request.method === 'DELETE'), false);
    });

    it('only resolves a person that is meant exactly', async () => {
        fake.json('GET /graph/v1.0/users', {value: [{displayName: 'Tim Mustermann', id: 'u1', onPremisesSamAccountName: 'tim'}]});
        fake.json('GET /graph/v1.0/groups', {value: [{displayName: 'Trainer', id: 'g1'}]});

        assert.equal((await client.person.find('TIM')).id, 'u1');
        assert.equal((await client.person.find('trainer')).kind, 'group');
        await assert.rejects(client.person.find('ti', ['user']), /Tim Mustermann \(user, u1\)/);
    });

    it('sends only tags the item does not have', async () => {
        fake.json(`GET ${ROOT}/a.txt`, {'@libre.graph.tags': ['x'], id: 's$1!a'});
        fake.on('PUT /graph/v1.0/extensions/org.libregraph/tags', (_request, response) => response.writeHead(200).end());

        assert.deepEqual(await client.tag.add(SPACE, 'a.txt', ['x', 'a']), ['a', 'x']);
        assert.deepEqual(JSON.parse(fake.requests.at(-1)!.body.toString()), {resourceId: 's$1!a', tags: ['a']});
        await assert.rejects(client.tag.add(SPACE, 'a.txt', ['a,b']), OpenCloudExceptionInvalidInput);
    });

    it('collects apps by name and refuses types no app creates', async () => {
        fake.json('GET /app/list', {'mime-types': [{allow_creation: true, app_providers: [{name: 'Collabora'}], ext: 'odt'}, {app_providers: [{name: 'Collabora'}], ext: 'pdf'}]});

        assert.deepEqual(await client.app.getApps(), [{creates: ['odt'], description: undefined, name: 'Collabora', types: ['odt', 'pdf']}]);
        await assert.rejects(client.app.createDocument(SPACE, 'a.pdf'), /possible are: odt/);
    });

    it('creates and opens documents with an app', async () => {
        fake.json('GET /app/list', {'mime-types': [{allow_creation: true, app_providers: [{name: 'Collabora'}], ext: 'odt'}]});
        fake.json('GET /graph/v1.0/drives/s$1/items/s$1', {id: 's$1!root', root: {}});
        fake.json('POST /app/new', {file_id: 'x'});
        fake.json(`GET ${ROOT}/a.odt`, {id: 's$1!a'});
        fake.json('POST /app/open-with-web', {uri: 'https://cloud/x'});

        await client.app.createDocument(SPACE, 'a.odt');
        assert.equal(fake.requests.at(-1)?.url, '/app/new?filename=a.odt&parent_container_id=s%241%21root');
        assert.equal(await client.app.openInApp(SPACE, 'a.odt', 'Collabora'), 'https://cloud/x');
    });
});
