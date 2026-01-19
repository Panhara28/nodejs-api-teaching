const userService = require("../services/userService");

const listUsers = async (req, res) => {
  try {
    const users = await userService.listUsers();
    res.json(users);
  } catch (err) {
    res.json({ message: "Something went wrong" });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.json(user);
  } catch (err) {
    res.json({ message: "Something went wrong" });
  }
};

const createUser = async (req, res) => {
  try {
    await userService.createUser(req.body);
    res.json({ message: "user has been created" });
  } catch (err) {
    res.json({ message: "Something went wrong" });
  }
};

const updateUser = async (req, res) => {
  try {
    await userService.updateUser(req.params.id, req.body);
    res.json({ message: "user has been updated" });
  } catch (err) {
    res.json({ message: "Something went wrong" });
  }
};

const deleteUser = async (req, res) => {
  try {
    await userService.deleteUser(req.params.id);
    res.json({ message: "user has been deleted" });
  } catch (err) {
    res.json({ message: "Something went wrong" });
  }
};

module.exports = {
  listUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
