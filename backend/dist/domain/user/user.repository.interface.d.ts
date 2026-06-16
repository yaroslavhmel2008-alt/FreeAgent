import { User } from "./user.entity";
export interface IUserRepository {
    findByEmail(email: string): Promise<any>;
    findByPhone(phoneNumber: string): Promise<any>;
    findById(id: string): Promise<any>;
    create(userData: User): Promise<any>;
    updateUser(id: string, userData: User): Promise<any>;
    deleteUser(id: string): Promise<any>;
    updateRating(id: string, rating: number): Promise<any>;
    updateBalance(id: string, balance: number): Promise<any>;
    updateCoins(id: string, coins: number): Promise<any>;
    addRating(userId: string, pointsToAdd: number): Promise<any>;
    addReward(userId: string, ratingReward: number): any;
    subtractRating(userId: string, penalty: number): any;
}
//# sourceMappingURL=user.repository.interface.d.ts.map