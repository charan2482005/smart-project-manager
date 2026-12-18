const Task = require("../models/taskModel");
const Project = require("../models/projectModel");

// Create a task
const createTask = async (req, res) => {
    try {
        const {
            title,
            description,
            priority,
            status,
            dueDate,
            projectId
        } = req.body;

        if (!title || !projectId) {
            return res.status(400).json({
                success: false,
                message: "Task title and project ID are required"
            });
        }

        const project = await Project.findOne({
            _id: projectId,
            owner: req.user._id
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const task = await Task.create({
            title,
            description,
            priority,
            status,
            dueDate: dueDate || undefined,
            project: projectId,
            createdBy: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Get all tasks
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            createdBy: req.user._id
        })
        .populate("project", "name")
        .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: tasks.length,
            tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch tasks"
        });
    }
};

// Update a task
const updateTask = async (req, res) => {
    try {
        const allowedFields = [
            "title",
            "description",
            "status",
            "priority",
            "dueDate"
        ];

        const updates = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        if (req.body.projectId !== undefined) {
            const project = await Project.findOne({
                _id: req.body.projectId,
                owner: req.user._id
            });

            if (!project) {
                return res.status(404).json({
                    success: false,
                    message: "Project not found"
                });
            }

            updates.project = req.body.projectId;
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                createdBy: req.user._id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        ).populate("project", "name");

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete a task
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }
};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask
};