const mongoose = require("mongoose");
const Bug = require("../models/Bug");

// Get all bugs (can filter by status and priority)
const getBugs = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;

    const bugs = await Bug.find(filter).sort({ createdAt: -1 });
    res.status(200).json(bugs);
  } catch (error) {
    next(error);
  }
};

// Get one bug by id
const getBugById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(400);
      throw new Error("Invalid bug id");
    }
    const bug = await Bug.findById(req.params.id);
    if (!bug) {
      res.status(404);
      throw new Error("Bug not found");
    }
    res.status(200).json(bug);
  } catch (error) {
    next(error);
  }
};

// Add a new bug
const createBug = async (req, res, next) => {
  try {
    const { title, description, priority, status } = req.body;
    const bug = await Bug.create({ title, description, priority, status });
    res.status(201).json(bug);
  } catch (error) {
    next(error);
  }
};

// Update a bug
const updateBug = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(400);
      throw new Error("Invalid bug id");
    }
    const { title, description, priority, status } = req.body;
    const bug = await Bug.findByIdAndUpdate(
      req.params.id,
      { title, description, priority, status },
      { new: true, runValidators: true }
    );
    if (!bug) {
      res.status(404);
      throw new Error("Bug not found");
    }
    res.status(200).json(bug);
  } catch (error) {
    next(error);
  }
};

// Delete a bug
const deleteBug = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(400);
      throw new Error("Invalid bug id");
    }
    const bug = await Bug.findByIdAndDelete(req.params.id);
    if (!bug) {
      res.status(404);
      throw new Error("Bug not found");
    }
    res.status(200).json({ message: "Bug deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getBugs, getBugById, createBug, updateBug, deleteBug };