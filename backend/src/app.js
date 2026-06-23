const express = require("express");
const cors = require("cors");

const taskRoutes = require("./routes/tasks");

const app = express();

// чтобы можно было читать JSON
app.use(express.json());

// чтобы React мог обращаться к backend
app.use(cors());

// подключаем маршруты
app.use("/tasks", taskRoutes);

// запускаем сервер
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});