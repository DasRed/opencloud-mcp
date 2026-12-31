import type GraphSearchContainerInterface from '@/model/api/GraphSearchContainerInterface';

export default interface GraphSearchResponseInterface {
    value?: {hitsContainers?: GraphSearchContainerInterface[]}[];
}
