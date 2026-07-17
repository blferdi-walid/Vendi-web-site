const { validationResult } = require('express-validator')
const mongoose = require('mongoose')
const Product = require('../models/Product.model')
const Category = require('../models/Category.model')
const multer = require('multer')
const auth = require('../auth/middelware')
// Get all products
const getAllProducts = async (req, res) => {

  
  try {
    // Get all products and populate category
    const products = await Product.find().populate('category', 'name');
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Get single product
const getSingleProduct = async (req, res) => {
  try {
    const { productId } = req.params
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: 'Invalid product id' })
    }
    const product = await Product.findById(productId).populate('category', 'name')
    if (!product) return res.status(404).json({ message: 'Product Not Found' })
    res.status(200).json(product)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}



const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './images') 
  },
  filename: function (req, file, cb) {
    const filename = Date.now() + '-' + file.originalname
    cb(null, filename)
  }
})

const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    // Allow JPEG and PNG images
    const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    const allowedExtensions = ['jpg', 'jpeg', 'png'];
    
    const fileExtension = file.originalname.split('.').pop().toLowerCase();
    
    if (allowedMimeTypes.includes(file.mimetype) && allowedExtensions.includes(fileExtension)) {
      cb(null, true)
    } else {
      cb(new Error('Only JPEG and PNG images are allowed!'), false); // Fixed error message
      console.error('Rejected file:', file.originalname, 'MIME type:', file.mimetype);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
})

// Create new product
const createNewProduct = async (req, res) => {
  try {
    const { name, description, price, stock, category, user } = req.body || {}

    if (!name || !price || !category) {
      return res.status(400).json({ message: 'name, price, and category are required' })
    }

    // Handle category: convert name to ObjectId if needed
    let categoryId = category
    if (!mongoose.Types.ObjectId.isValid(category)) {
      const categoryName = String(category).trim().toLowerCase()
      let cat = await Category.findOne({ name: categoryName })
      if (!cat) cat = await Category.create({ name: categoryName })
      categoryId = cat._id
    }

    // Handle user: validate if provided user exists
    if (!user || !mongoose.Types.ObjectId.isValid(user)) {
      return res.status(400).json({ message: 'Valid user ID is required' })
    }

    // Verify user exists
    const User = require('../models/User.model');
    const userExists = await User.findById(user);
    if (!userExists) {
      return res.status(400).json({ message: 'User not found' });
    }

    const userId = user

    // Handle uploaded image - store just the filename, not the path
    const imagePath = req.file ? `/images/${req.file.filename}` : null

    const newProduct = new Product({
      name,
      description,
      price: parseFloat(price), 
      stock: parseInt(stock) || 0, 
      category: categoryId,
      user: userId,
      images: imagePath, 
    })

    await newProduct.save()
    
    // Return product with populated fields
    const populatedProduct = await Product.findById(newProduct._id)
      .populate('category', 'name')
      .populate('user', 'name email');
    
    res.status(201).json({
      message: 'Product created successfully',
      product: populatedProduct
    })
  } catch (err) {
    console.error('Create product error:', err);
    res.status(500).json({ message: err.message })
  }
}

// Update product
const updateProduct =  async (req, res) => {
  try {
    const { productId } = req.params
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: 'Invalid product id' })
    }
    const body = req.body || {}
    // handle category name in update as well
    if (body.category && !mongoose.Types.ObjectId.isValid(body.category)) {
      const name = String(body.category).trim().toLowerCase()
      let cat = await Category.findOne({ name })
      if (!cat) cat = await Category.create({ name })
      body.category = cat._id
    }

    const product = await Product.findByIdAndUpdate(productId, body, {
      new: true,
      runValidators: true
    })
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json(product)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Delete product
const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: 'Invalid product id' })
    }
    const product = await Product.findByIdAndDelete(productId)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json({ msg: `Successfully deleted product ${productId}`, deleted: product })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = {
  getAllProducts,
  getSingleProduct,
  createNewProduct,
  updateProduct,
  deleteProduct,
  upload 
}

