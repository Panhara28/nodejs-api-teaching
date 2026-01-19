const bcrypt = require("bcrypt");
const userModel = require("../models/userModel");

const createError = (status, message) => {
  const err = new Error(message);
  err.status = status;
  return err;
};

const authenticate = async (username, password) => {
  const result = await userModel.findByUsername(username);

  if (!result || result.length === 0) {
    throw createError(404, "Username does not exist");
  }

  const user = result[0];
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw createError(401, "Wrong password");
  }

  return user;
};

const signup = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  await userModel.createAuthUser(data.username, hashedPassword);
};

const signin = async (data) => authenticate(data.username, data.password);

const listUsers = async () => userModel.listUsers();

const getUserById = async (id) => {
  const result = await userModel.findById(id);
  return result[0];
};

const createUser = async (data) => userModel.createUser(data);

const updateUser = async (id, data) => userModel.updateUserById(id, data);

const deleteUser = async (id) => userModel.deleteUserById(id);

module.exports = {
  authenticate,
  signup,
  signin,
  listUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
