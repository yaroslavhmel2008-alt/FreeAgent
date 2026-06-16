import { IPitch } from "./pitch.interface";

export class Pitch implements IPitch {
    constructor(
        public name: string,
        public address: string,
        public price?: number,
        public rating?: number,
        public latitude?: number,
        public longitude?: number,
        readonly id?: string,
    ) {}
}