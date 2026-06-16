import { UserLevel } from "../enums/user-level.enum";
import { IQuest } from "./quest.interface";

export class Quest implements IQuest {
    public title: string;
    public description: string;
    public minLevel: UserLevel;
    public maxLevel: UserLevel;
    public ratingReward: number;
    readonly id?: string;
    public videoUrl?: string;
    public createdAt?: Date;
    public requiredQuestId?: string;
    constructor(
        data: IQuest,
    ) {
        this.title = data.title;
        this.description = data.description;
        this.minLevel = data.minLevel;
        this.maxLevel = data.maxLevel;
        this.ratingReward = data.ratingReward;
        this.id = data.id;
        this.videoUrl = data.videoUrl;
        this.createdAt = data.createdAt;
        this.requiredQuestId = data.requiredQuestId;
    }
}
