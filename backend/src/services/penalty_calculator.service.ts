export class PenaltyCalculator {
    /**
     * Розраховує штраф у XP за вихід із матчу.
     * @param matchDate Дата і час початку матчу
     * @returns Кількість XP, яку треба відняти (від 0 до 72)
     */
    static calculateLeavePenalty(matchDate: Date): number {
        const now = new Date();
        const msUntilMatch = matchDate.getTime() - now.getTime();

        // Переводимо мілісекунди в повні години (округлюємо в меншу сторону)
        const hoursUntilMatch = Math.floor(msUntilMatch / (1000 * 60 * 60));

        // 1. Якщо до матчу більше 72 годин (3+ дні) — вихід вільний
        if (hoursUntilMatch >= 72) {
            return 0;
        }

        // 2. Якщо матч уже почався, йде зараз, або ми запізнилися — максимальний штраф
        if (hoursUntilMatch <= 0) {
            return 72;
        }

        // 3. Динамічний розрахунок за нашою формулою
        return 72 - hoursUntilMatch;
    }
}