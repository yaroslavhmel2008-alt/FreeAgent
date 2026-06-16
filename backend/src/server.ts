import 'dotenv/config';
import app from './app';
import cron from 'node-cron';
import { pool } from './config/db';

const PORT = process.env.PORT || 3000;

cron.schedule('*/5 * * * *', async () => {
    try {
        const result = await pool.query(`
            UPDATE matches
            SET status = 'ended'
            WHERE status IN ('open', 'full', 'started')
              AND (date + (COALESCE(duration, 90) * INTERVAL '1 minute')) < NOW()
                RETURNING id, date, status
        `);
        if (result.rowCount && result.rowCount > 0) {
            console.log(`✅ Оновлено статус ${result.rowCount} прострочених матчів → finished`);
        }
    } catch (err) {
        console.error('❌ Помилка оновлення статусів матчів:', err);
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`API Documentation:`);
    console.log(` POST   http://localhost:${PORT}/users/register - Реєстрація`);
    console.log(` POST   http://localhost:${PORT}/users/login - Вхід`);
    console.log(` GET    http://localhost:${PORT}/users/:id - Профіль`);
    console.log(` PUT    http://localhost:${PORT}/users/:id - Оновлення`);
    console.log(` DELETE http://localhost:${PORT}/users/:id - Видалення`);
    console.log(` POST   http://localhost:${PORT}/matches/create - Створити матч`);
    console.log(` GET    http://localhost:${PORT}/matches/:id - Матч`);
    console.log(` PUT    http://localhost:${PORT}/matches/:id - Оновлення матчу`);
    console.log(` DELETE http://localhost:${PORT}/matches/:id - Видалення матчу`);
    console.log(` POST   http://localhost:${PORT}/pitches/create - Створити поле`);
    console.log(` GET    http://localhost:${PORT}/pitches/:id - Поле`);
    console.log(` PUT    http://localhost:${PORT}/pitches/:id - Оновлення поля`);
    console.log(` DELETE http://localhost:${PORT}/pitches/:id - Видалення поля`);
    console.log(` POST   http://localhost:${PORT}/match-players/create - Приєднатися до матчу`);
    console.log(` GET    http://localhost:${PORT}/match-players/match/:id - Гравці матчу`);
    console.log(` GET    http://localhost:${PORT}/match-players/player/:id - Матчі гравця`);
    console.log(` PUT    http://localhost:${PORT}/match-players/:id - Оновлення гравця`);
    console.log(` DELETE http://localhost:${PORT}/match-players/:id - Покинути матч`);
});