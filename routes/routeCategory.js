const express = require("express");
const router = express.Router();

//const multer = require("multer");

const {
  addCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} = require("../controllers/CategoryController");

//const upload = require("../middleware/upload");

// router.post(
//   "/categories",
//   upload.single("image"),
//   addCategory
// );
const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/category/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post("/categories", upload.array("files"), addCategory);
// 📥 Get categories
router.get("/categories", getCategories);

// ✏️ Update category
router.put("/categories/:id", updateCategory);

// ❌ Delete category
//router.DELETE("/categories/:id/:app_id", deleteCategory);
router.delete("/categories/:id/:app_id", deleteCategory);

module.exports = router;