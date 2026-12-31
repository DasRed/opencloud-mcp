export default interface AppInterface {
    /** extensions of the types it creates new documents of */
    creates: string[];
    description?: string;
    name: string;
    /** extensions of the types it opens */
    types: string[];
}
