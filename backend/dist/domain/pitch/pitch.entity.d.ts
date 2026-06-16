import { IPitch } from "./pitch.interface";
export declare class Pitch implements IPitch {
    name: string;
    address: string;
    price?: number | undefined;
    rating?: number | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
    readonly id?: string | undefined;
    constructor(name: string, address: string, price?: number | undefined, rating?: number | undefined, latitude?: number | undefined, longitude?: number | undefined, id?: string | undefined);
}
//# sourceMappingURL=pitch.entity.d.ts.map