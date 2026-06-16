export interface IReview {
    readonly id?: string;
    ticketId: string;
    rating: number;
    comment?: string;
    createdAt?: Date;
}
