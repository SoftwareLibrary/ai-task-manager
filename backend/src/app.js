const express = require("express");
const cors = require("cors");

const taskRoutes = require("./routes/tasks");

const app = express();


// Логирование HTTP запросов
app.use((req, res, next) => {

    const time = new Date().toLocaleString();

    console.log(
        `[${time}] Обработка запроса: ${req.method} ${req.url}`
    );

    next();

});


app.use(cors());

app.use(express.json());


app.use("/tasks", taskRoutes);



app.listen(5000, () => {

    console.log(
        "Server running on http://localhost:5000"
    );

});