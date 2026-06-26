# AI Task Manager

Веб-приложение для управления задачами.

## Используемые технологии

Frontend:
- React
- JavaScript
- Vite

Backend:
- Node.js
- Express

Database:
- PostgreSQL

Additional:
- Python CSV export
- Git


# Структура проекта


backend/
    src/
        app.js
        db.js
        routes/
        controllers/


frontend/
    src/
        App.jsx
        api/


database/
    schema.sql


python/
    export_tasks.py



# Backend запуск


Перейти:

cd backend


Установить зависимости:

npm install


Запустить:

node src/app.js


Сервер:

http://localhost:5000



# Frontend запуск


Перейти:

cd frontend


Установить зависимости:

npm install


Запуск:

npm run dev


Открыть:

http://localhost:5173



# Database


Создать базу:

task_manager


Запустить:

database/schema.sql



# Python экспорт


Установить:

python -m pip install psycopg2-binary


Запуск:

cd python

python export_tasks.py


Результат:

tasks.csv



# Проверка работы


GET:

http://localhost:5000/tasks


Должен вернуть список задач.


Функции:

- создание задач
- просмотр задач
- изменение статуса
- удаление задач
- экспорт CSV