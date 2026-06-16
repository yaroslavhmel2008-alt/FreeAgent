import { INotification } from "./notification.interface";

export class Notification implements INotification {
    constructor(
        public userId: string,
        public message: string,
        public isRead: boolean = false,
        public id?: string,
        public createdAt?: Date
    ) {
    }
}