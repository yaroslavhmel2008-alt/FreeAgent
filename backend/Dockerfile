# Використовуємо легку версію Node.js
FROM node:20-alpine

# Встановлюємо робочу директорію всередині контейнера
WORKDIR /app

# Копіюємо package.json та package-lock.json
COPY package*.json ./

# Встановлюємо залежності
RUN npm install

# Копіюємо весь інший код
COPY . .

# Відкриваємо порт для Vite
EXPOSE 3000

# Запускаємо сервер Vite з доступом ззовні контейнера
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "3000"]