const express = require('express')
const categoryControler = require('../controllers/category.controller')


const router = express.Router()

//crud operation

// get all categories
router.route('/')
        .get( categoryControler.getAllCategories)
        .post(categoryControler.createCategory);
        // delete category
        router.route('/:id')
                .delete(categoryControler.deleteCategory);
module.exports = router