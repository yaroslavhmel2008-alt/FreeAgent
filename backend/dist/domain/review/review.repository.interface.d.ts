import { IReview } from "./review.interface";
export interface IReviewRepository {
    create(data: IReview): Promise<IReview>;
    findByTicketId(ticketId: string): Promise<IReview[]>;
    findByMatchId(matchId: string): Promise<IReview[]>;
    findByUserAndMatch(userId: string, matchId: string): Promise<any>;
}
//# sourceMappingURL=review.repository.interface.d.ts.map