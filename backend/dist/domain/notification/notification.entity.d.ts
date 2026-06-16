import { INotification } from "./notification.interface";
export declare class Notification implements INotification {
    userId: string;
    message: string;
    isRead: boolean;
    id?: string | undefined;
    createdAt?: Date | undefined;
    constructor(userId: string, message: string, isRead?: boolean, id?: string | undefined, createdAt?: Date | undefined);
}
//# sourceMappingURL=notification.entity.d.ts.map