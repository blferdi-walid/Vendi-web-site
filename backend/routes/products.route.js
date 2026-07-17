const express = require('express')
const productControler = require('../controllers/product.Controller')
const auth = require('../auth/middelware');
const { validateProduct } = require('../middleware/validationSchemaProduct')
const router = express.Router()

//crud operation

router.route('/')
        // get all products
        .get(productControler.getAllProducts)
        // create new product with image upload
        .post(productControler.upload.single('image'), auth('admin'),validateProduct(), productControler.createNewProduct);

router.route('/:productId')
        // get single course
        .get(auth('admin'),productControler.getSingleProduct)
        //update course information
        .patch(auth('admin'), productControler.updateProduct)
        // delete course
        .delete(auth('admin'),productControler.deleteProduct)


module.exports = router