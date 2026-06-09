const express = require('express');
const storeRouter = express.Router();
 const { getProducts } = require('../controllers/productController');
storeRouter.get('/store',getProducts);
module.exports=storeRouter;