const productService = require("../services/productService");

const addProduct = async (req, res) => {
  try {
    await productService.addProduct(req.body);
    res.json({ message: "ok" });
  } catch (err) {
    res.json({ message: "Something went wrong" });
  }
};

module.exports = {
  addProduct,
};
