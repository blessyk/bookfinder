const mongoose = require("mongoose")

const bookschema = new mongoose.Schema({
    title: String,
    author: String,
    category: String,
    price: Number,
    pages: Number,
    year: Number
})

module.exports = mongoose.model("Book", bookschema)