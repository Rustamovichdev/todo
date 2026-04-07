// get all tasks
const tasks = require("../data/task.data");
const { v4: uuid4v } = require("uuid");
const getAllTasks = (req, res) => {
    const { limit, page = 1, skiw } = req.query;
    if (tasks.length > 10) {
        //
        let limit = 5;
        const result = tasks.slice(0, limit + 1);
    } else {
        return res.status(201).json({
            success: true,
            data: tasks,
        });
    }
    return;
};
// create 1 task
const createTasks = (req, res) => {
    const { taskTitle, taskDesc, startDate, endDate } = req.body;

    const exten = tasks.find(
        (item) => item.taskTitle === taskTitle || item.startDate === startDate,
    );

    if (exten) {
        res.status(201).json({
            success: true,
            message: "Siz avval yaratgansiz bu taskni",
        });
    }

    const newTask = {
        id: uuid4v(),
        taskTitle: taskTitle,
        taskDesc: taskDesc,
        startDate: startDate,
        endDate: endDate,
        isActive: false,
        status: "done",
    };

    tasks.push(newTask);

    res.status(201).json({
        success: true,
        message: "Task yaraildi",
        data: newTask,
    });
};

module.exports = { getAllTasks, createTasks };

// 45
