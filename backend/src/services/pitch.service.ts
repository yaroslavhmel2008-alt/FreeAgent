import {Pitch} from "../domain/pitch/pitch.entity";
import {IPitch} from "../domain/pitch/pitch.interface";
import { IPitchService } from "../domain/pitch/pitch.service.interface";
import { IPitchValidator } from "../domain/pitch/pitch.validator.interface";
import { IPitchRepository } from "../domain/pitch/pitch.repository.interface";


export class PitchService implements IPitchService {
    constructor(
         private pitchValidator: IPitchValidator,
         private pitchRepository: IPitchRepository
    ) {}

    async createPitch(data: IPitch) {
        await this.pitchValidator.validateCreate(data);
        
        const newPitch = new Pitch(
            data.name,
            data.address,
            data.price, 
            data.rating,
        )
        
        const savedPitch = await this.pitchRepository.createPitch(newPitch);
        return savedPitch;
    }
    
    async updatePitch(id: string, data: Partial<IPitch>) {
        await this.pitchValidator.validateId(id)
        await this.pitchValidator.validateUpdate(data);
        
        const PitchInDb = await this.pitchRepository.findById(id);
        
        if(!PitchInDb) {
            throw new Error("Поле не знайдено");
        }
        
        const updatePitch = new Pitch(
            data.name || PitchInDb.name,
            data.address || PitchInDb.address,
            data.price || PitchInDb.price,  
            data.rating || PitchInDb.rating,
        )
        
        const result = await this.pitchRepository.updatePitch(id, updatePitch);
        return result;
    }
    
    async getPitch(id: string) {
        await this.pitchValidator.validateId(id);
        
        const PitchInDb = await this.pitchRepository.findById(id);
        
        if(!PitchInDb) {
            throw new Error("Поле не знайдено в базі даних")
        }
        
        return PitchInDb;
    }
    
    async deletePitch(id: string) {
        await this.pitchValidator.validateId(id);
        
        const PitchInDb = await this.pitchRepository.findById(id);
        
        if(!PitchInDb) {
            throw new Error("Поля не існує")
        }
        
        const result = await this.pitchRepository.deletePitch(id);
        return result;   
    }

    async getAllPitches() {
        return await this.pitchRepository.getAll();
    }
}