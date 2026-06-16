import { IReview } from "./review.interface";
export declare class Review implements IReview {
    ticketId: string;
    rating: number;
    comment?: string | undefined;
    readonly id?: string | undefined;
    createdAt?: Date | undefined;
    constructor(ticketId: string, rating: number, comment?: string | undefined, id?: string | undefined, createdAt?: Date | undefined);
}
//# sourceMappingURL=review.entity.d.ts.map