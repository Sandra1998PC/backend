const express = require("express");

const {
    addProductController,
    getAllProductController,
    getAProductController,
    updateProductController,
    removeProductController
} = require("./controllers/productController");

const router = express.Router();

router.post("/addproduct", addProductController);

router.get("/getAllProducts", getAllProductController);

router.get("/getAProduct/:id", getAProductController);

router.put("/updateProduct/:id", updateProductController);

router.delete("/delete/:id", removeProductController);

module.exports = router;
