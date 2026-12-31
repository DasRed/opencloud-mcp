export default interface NotificationInterface {
    id: string;
    message: string;
    object?: string;
    objectType?: string;
    subject: string;
    when?: string;
}
