import {IPitch} from "../domain/pitch/pitch.interface";
import { IPitchValidator } from "../domain/pitch/pitch.validator.interface";

export class PitchValidator implements IPitchValidator{
    async validateCreate(data: IPitch){
       
        if(typeof data.name !== "string" || data.name.trim().length === 0){
            throw new Error("Назва поля є обов'язковою")
        }
        
        if (data.name.length > 100){
            throw new Error("Довжина назви не повинна бути більшою за 100 символів")
        }
        
        if(typeof data.address !== "string" || data.address.trim().length === 0){
            throw new Error("Адреса поля є обов'язковою")
        }
        
        if(data.address.length > 255){
            throw new Error("Довжина адреси не повинна бути більшою за 255 символів")
        }
    }
    
    async validateUpdate(data: Partial<IPitch>){
        if(Object.keys(data).length === 0){
            throw new Error("Нічого не змініться")
        }
        
        if(data.name !== undefined){
            if(typeof data.name !== "string" || data.name.trim().length === 0){
                throw new Error("Назва поля є обов'язковою")
            }

            if (data.name.length > 100){
                throw new Error("Довжина назви не повинна бути більшою за 100 символів")
            }
        }
        
        if(data.address !== undefined){
            if(typeof data.address !== "string" || data.address.trim().length === 0){
                throw new Error("Адреса поля є обов'язковою")
            }

            if(data.address.length > 255){
                throw new Error("Довжина адреси не повинна бути більшою за 255 символів")
            }
        }
    }

    async validateId(id: string) {
        if(!id || typeof id !== "string" || id.trim() === "") {
            throw new Error("Некоректний ID. Очікується рядок (UUID).");
        }
    }
}