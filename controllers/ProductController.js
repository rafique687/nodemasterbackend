const ProductModel = require("../models/ProductModel");
const UserModel = require("../models/UserModel");

exports.addProduct = async (req, res) => {
  try {
    const {
      app_id,
      category_id,
      name,
      description,
      price,
      status,
      quantity,
    } = req.body;

    if (!name || !price || !category_id) {
      return res.status(400).json({
        message: "Name, Price, Category required",
      });
    }

    const baseUrl = `${req.protocol}://${req.get("host")}`;

    const images = req.files
      ? req.files.map((file) =>
          `${baseUrl}/${file.path.replace(/\\/g, "/")}`
        )
      : [];

    const product = new ProductModel({
      app_id,
      category_id,
      name,
      description,
      price,
      status,
      quantity,
      images, // array of full URLs
    });

    await product.save();

    res.status(201).json({
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};
// GET PRODUCTS
exports.getProducts = async (req, res) => {
  try {
    const { id } = req.params;

    const products = await ProductModel.find({ app_id: id }).populate(
      "category_id"
    );

    res.json({ data: products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ALL PRODUCTS
exports.allProducts = async (req, res) => {
  try {
    // Fetch products
    const products = await ProductModel.find().populate("category_id");

    // Attach user data using app_id
    const updatedProducts = await Promise.all(
      products.map(async (product) => {
        const user = await UserModel.findOne({
          user_id: product.app_id,
        }).select("app_name mobile email");

        return {
          ...product.toObject(),
          userData: user || null,
        };
      })
    );

    res.json({
      success: true,
      data: updatedProducts,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// SINGLE
exports.getSingleProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await ProductModel.findById(id).populate(
      "category_id"
    );

    res.json({ data: product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    let product = await ProductModel.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Not found" });
    }

    let images = product.images;

    if (req.files && req.files.length > 0) {
      images = req.files.map((f) => f.filename);
    }

    const updated = await ProductModel.findByIdAndUpdate(
      id,
      { ...req.body, images },
      { new: true }
    );

    res.json({ data: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
exports.deleteProduct = async (req, res) => {
  try {
    const { id, app_id } = req.params;

    const deleted = await ProductModel.findOneAndDelete({
      _id: id,
      app_id: app_id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProduct = async (req,res)=>{
  try {
      const { id } = req.params;
  
      const deletedProd = await ProductModel.findByIdAndDelete(id);
  
      if (!deletedProd) {
        return res.status(404).json({
          message: "User not found",
        });
      }
  
      res.status(200).json({
        message: "User deleted successfully",
        data: deletedProd,
      });
  
    } catch (error) {
      res.status(500).json({
        message: "Server error",
        error: error.message,
      });
    }

}

exports.updateProductStatus = async (req,res)=>{
   try {
      const { id } = req.params;
      const { status } = req.body;
      // 1. Validate input
      const allowedStatus = ["PENDING", "APPROVED","REJECTED"];
      if (!status || !allowedStatus.includes(status)) {
        return res.status(400).json({
          message: "Invalid status value",
          allowedStatus,
        });
      }
      const updatedProd = await ProductModel.findByIdAndUpdate(
        id,
        { status },
        { new: true } // return updated document
      );
  
      if (!updatedProd) {
        return res.status(404).json({
          message: "Product not found",
        });
      }
  
      // 3. Response
      res.status(200).json({
        message: "Product status updated successfully",
        data: updatedProd,
      });
    } catch (error) {
      res.status(500).json({
        message: "Server error",
        error: error.message,
      });
    }


}