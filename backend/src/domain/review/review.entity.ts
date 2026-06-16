import { IReview } from "./review.interface";

export class Review implements IReview {
    constructor(
        public ticketId: string,
        public rating: number,
        public comment?: string,
        readonly id?: string,
        public createdAt?: Date
    ) {}
}
