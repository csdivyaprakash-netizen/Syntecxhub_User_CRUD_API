const express = require("express");
const Product = require("../models/products.models.js");
const router = express.Router();
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct, } = require("../controllers/product.controllers.js");


router.get('/', getProducts);

router.get('/:id', getProduct);

router.post('/', createProduct);

//updation

router.put('/:id', updateProduct);

//deletion

router.put('/:id', deleteProduct);



module.exports = router;