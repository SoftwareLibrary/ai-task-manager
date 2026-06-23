const router = require("express").Router();

const controller = require("../controllers/taskController");

// получить все задачи
router.get("/", controller.getTasks);

// создать задачу
router.post("/", controller.createTask);

// обновить задачу
router.put("/:id", controller.updateTask);

// удалить задачу
router.delete("/:id", controller.deleteTask);

module.exports = router;