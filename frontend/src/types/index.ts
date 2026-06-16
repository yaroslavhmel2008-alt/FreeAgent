export interface IUser {
    id: string;
    name: string;
    lastname?: string;
    email?: string;
    phoneNumber?: string;
    position?: string;
    rating?: string;
    level?: string;
    minRating?: string;
    balance?: string;
    coins: number;
    avatarUrl?: string;
    role?: string;
}

export interface IMatch {
    id: string;
    date: string;
    maxPlayers: number;
    pricePerPlayer: string;
    pitchId: string;
    createdBy: string;
    status: string;
    minRating: string;
    duration?: number;
}

export interface IPitch {
    id: string;
    name: string;
    address: string;
    price: string;
    rating?: string;
    latitude?: number;
    longitude?: number;
}

export interface INotification {
    id: string;
    userId: string;
    message: string;
    isRead: boolean;
    createdAt: string;
}

export interface AuthResponse {
    accessToken: string;
    refreshToken: string;
    user: IUser;
}

export interface StoreItem {
    id: string;
    name: string;
    description: string;
    priceCoins: number;
    itemType: string;
    imageUrl: string;
    createdAt?: string;
}

export interface BuyResponse {
    success: boolean;
    message: string;
    remainingCoins?: number;
}