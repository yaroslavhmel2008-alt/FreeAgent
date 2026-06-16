import { IReview } from "../domain/review/review.interface";
import { IReviewRepository } from "../domain/review/review.repository.interface";
export declare class ReviewRepository implements IReviewRepository {
    create(data: IReview): Promise<{
        id: any;
        ticketId: any;
        rating: any;
        comment: any;
        createdAt: any;
    }>;
    findByTicketId(ticketId: string): Promise<{
        id: any;
        ticketId: any;
        rating: any;
        comment: any;
        createdAt: any;
    }[]>;
    findByMatchId(matchId: string): Promise<{
        id: any;
        ticketId: any;
        rating: any;
        comment: any;
        createdAt: any;
    }[]>;
    findByUserAndMatch(userId: string, matchId: string): Promise<{
        id: any;
        ticketId: any;
        rating: any;
        comment: any;
        createdAt: any;
    } | null>;
}
//# sourceMappingURL=review.repository.d.ts.map