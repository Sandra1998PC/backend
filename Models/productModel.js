const mongoose = require("mongoose")

const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true
    },
    productRate: {
        type: String,
        required: true
    },
    productDescription: {
        type: String,
        required: true
    }
})

const products = mongoose.model("products", productSchema)
module.exports = products