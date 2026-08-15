// backend/controllers/productController.js
import Product from "../models/product.js";

//create a new product

export const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json({
      message: "Product created successfully",
      product,
    })

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};

//get all products

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};

//get all products

export const getAllProducts = async (req, res) => {
  try {
    const{search,category} = req.query;
    let filter = {};
    if(search){
      filter.title = { $regex: search, $options: "i" }; // Case-insensitive search
    }
    if(category){
      filter.category = { $regex: `^${category}$`, $options: "i" }; // Case-insensitive exact match
    }
    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};

//update a product

export const updateProduct = async (req, res) => {
  try {
    const { _id, __v, createdAt, updatedAt, ...updateData } = req.body;
    const updated = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json({
      message: "Product updated successfully",
      updated,
    })
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
}

//delete a product

export const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({
      message: "Product deleted successfully",
    })
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
}