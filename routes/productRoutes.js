const express = require("express");
const productController = require("../controllers/productController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/products/add", authMiddleware, productController.addProduct);

module.exports = router;
