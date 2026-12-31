export default interface PersonInterface {
    id: string;
    kind: 'group' | 'user';
    login?: string;
    mail?: string;
    name: string;
}
