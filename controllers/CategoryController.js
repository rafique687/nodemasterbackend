const Category = require("../models/CategoryModel");



// ➕ Add Category
exports.addCategory = async (req, res) => {
  try {
       const { name, appid } = req.body;

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const images = req.files
      ? req.files.map((file) =>
          `${baseUrl}/${file.path.replace(/\\/g, "/")}`
        )
      : [];

    // ✅ Save image filename
    const category = new Category({
      name: name,
      app_id: appid,
      image :images,
  
    });

    await category.save();

    res.status(201).json({
      message: "Category added successfully",
      data: category,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};


// 📥 Get Categories
exports.getCategories = async (req, res) => {
  try {
  const  { app_id } = req.query;
  //console.log("idd",app_id);
  const categories = await Category.find({ app_id: app_id });
  //console.log(categories);

    res.status(200).json(categories);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// ✏️ Update Category
exports.updateCategory = async (req, res) => {
  try {

    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Category updated successfully",
      data: updatedCategory,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// ❌ Delete Category
exports.deleteCategory = async (req, res) => {
  try {
    console.log(req.params);
    //await Category.findByIdAndDelete(req.params.id);
    await Category.findOneAndDelete({
  _id: req.params.id,
  app_id: req.params.app_id,
});

    res.status(200).json({
      message: "Category deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};