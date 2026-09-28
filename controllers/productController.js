const products = require("../Models/productModel");

// Add Product
exports.addProductController = async (req, res) => {
    try {
        console.log("Inside Add Product Controller");
        const { productName, productRate, productDescription } = req.body;
        const existingProduct = await products.findOne({ productName });

        if (existingProduct) {
            return res.status(409).json({
                message: "Product already added!!!"
            });
        }

        const newProduct = await products.create({
            productName,
            productRate,
            productDescription
        });

        res.status(201).json({
            message: "Product added successfully",
            product: newProduct
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};


// Get All Products
exports.getAllProductController = async (req, res) => {
    try {
        console.log("Inside Get All Product Controller");

        const allProduct = await products.find();

        res.status(200).json(allProduct);

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};


// Get A Particular Product
exports.getAProductController = async (req, res) => {
    try {
        console.log("Inside Get A Product Controller");

        const { id } = req.params;

        const productDetails = await products.findById(id);

        if (!productDetails) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(productDetails);

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};


// Update Product
exports.updateProductController = async (req, res) => {
    try {
        console.log("Inside Update Product Controller");

        const { id } = req.params;
        const { productName, productRate, productDescription } = req.body;

        const updateProduct = await products.findByIdAndUpdate(
            id,
            {
                productName,
                productRate,
                productDescription
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updateProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product: updateProduct
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};


// Delete Product
exports.removeProductController = async (req, res) => {
    try {
        console.log("Inside Remove Product Controller");

        const { id } = req.params;

        const productDetails = await products.findByIdAndDelete(id);

        if (!productDetails) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            product: productDetails
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};