const express = require("express");
const router = express.Router();
//const upload = require("../middleware/upload");

const {
  addProduct,
  updateProduct,
  deleteProduct,
  getProducts,
  getSingleProduct,
  allProducts,
  updateProductStatus,
} = require("../controllers/ProductController");

const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// router.post("/add", upload.array("files"), (req, res) => {
//    res.json({
//     body: req.body,
//     files: req.files,
//   });
// });

router.post("/add", upload.array("files"),addProduct )

router.get("/view/:id", getProducts);
router.get("/single/:id", getSingleProduct);
router.put("/update/:id", upload.array("images", 10), updateProduct);
router.delete("/delete/:id/:app_id", deleteProduct);
//router.get("/allProduct", allProducts);
router.get("/allProducts", allProducts);
router.patch("/:id", updateProductStatus);
router.delete("/:id", deleteProduct);




module.exports = router;