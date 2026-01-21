const productModel = require("../models/productModel");

const addProduct = async (data) => productModel.createProduct(data);

module.exports = {
  addProduct,
};
