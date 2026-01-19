const express = require("express");
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/users/lists", authMiddleware, userController.listUsers);
router.get("/users/:id", authMiddleware, userController.getUserById);
router.post("/users/create", userController.createUser);
router.patch("/users/update/:id", userController.updateUser);
router.delete("/users/delete/:id", userController.deleteUser);

module.exports = router;
