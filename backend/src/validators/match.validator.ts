import {IMatch} from "../domain/match/match.interface";
import { IMatchValidator } from "../domain/match/match.validator.interface";

export class MatchValidator implements IMatchValidator {
    async validateCreate(data: IMatch) {
        if(!data.date) {
            throw new Error("Дата матчу є обов'язковою");
        }
        
        if(isNaN(new Date(data.date).getTime())) {
            throw new Error("Некоректний формат дати. Використовуйте стандартний формат (наприклад, YYYY-MM-DD)")
        }
        
        if(new Date(data.date) < new Date()) {
            throw new Error("Машина часу ще не винайдена: дата матчу не може бути у минулому");
        }
        
        if(typeof data.maxPlayers !== "number" ) {
            throw new Error("Максимальна кількість гравців має бути числом");
        }

        if (data.maxPlayers <= 1) {
            throw new Error("Для проведення матчу потрібно мінімум 2 гравці");
        }

        if (typeof data.pricePerPlayer !== 'number') {
            throw new Error("Ціна за гравця має бути числом (вкажіть 0, якщо матч безкоштовний)");
        }

        if (data.pricePerPlayer < 0) {
            throw new Error("Ціна за гравця не може бути від'ємною");
        }
        
        if(!data.pitchId) {
            throw new Error("Необхідно обрати футбольне поле для матчу");
        }
    }
    
    async validateUpdate(data: Partial<IMatch>) {
        if(Object.keys(data).length === 0) {
            throw new Error("Не передано жодних даних для оновлення")
        }
        
        if(data.date !== undefined){
            if(isNaN(new Date(data.date).getTime())) {
                throw new Error("Некоректний формат дати. Використовуйте стандартний формат (наприклад, YYYY-MM-DD)")
            }

            if(new Date(data.date) < new Date()) {
                throw new Error("Машина часу ще не винайдена: дата матчу не може бути у минулому");
            }
        }
        
        if(data.maxPlayers !== undefined){
            if(typeof data.maxPlayers !== "number" ) {
                throw new Error("Максимальна кількість гравців має бути числом");
            }

            if (data.maxPlayers <= 1) {
                throw new Error("Для проведення матчу потрібно мінімум 2 гравці");
            }
        }
        
        if(data.pricePerPlayer !== undefined){
            if (typeof data.pricePerPlayer !== 'number') {
                throw new Error("Ціна за гравця має бути числом (вкажіть 0, якщо матч безкоштовний)");
            }

            if (data.pricePerPlayer < 0) {
                throw new Error("Ціна за гравця не може бути від'ємною");
            }
        }
        
        if(data.pitchId !== undefined){
            if(!data.pitchId) {
                throw new Error("Необхідно обрати футбольне поле для матчу");
            }
        }
    }

    async validateId(id: string) {
        if(!id || typeof id !== "string" || id.trim() === "") {
            throw new Error("Некоректний ID. Очікується рядок (UUID).");
        }
    }
}