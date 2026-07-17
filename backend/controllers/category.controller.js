const mongoose = require('mongoose')
const Category = require('../models/Category.model')


// Create a new category

const createCategory = async (req, res) => {
  try {
    const { name } = req.body
    if (!name) {
      return res.status(400).json({ message: 'Category name is required' })
    }
    const category = await Category.findOne({ name: name.trim().toLowerCase() })
    if (category) {
      return res.status(400).json({ message: 'Category already exists' })
    }
    const newCategory = new Category({ name: name.trim().toLowerCase() })
    await newCategory.save()

    res.status(201).json({
      message: 'Category created successfully',
      category: newCategory
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }

}


// Get all categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find()
    res.json(categories)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}


// get speicifyed category by name
const getCategoryByName = async (req, res) => {
  try {
    const { name } = req.params 
    if (!name) {
      return res.status(400).json({ message: 'Category name is required' })
    }
    const category = await Category.findOne({ name: name.trim().toLowerCase() })
    if (!category) {
      return res.status(404).json({ message: 'Category not found' })
    }

    res.status(200).json(category)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
// Delete category by ID
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params
    if (!id) {
      return res.status(400).json({ message: 'Category ID is required' })
    }

    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid category ID format' })
    }
    
    const category = await Category.findByIdAndDelete(id)
    if (!category) {
      return res.status(404).json({ message: 'Category not found' })
    }

    res.status(200).json({ 
      message: 'Category deleted successfully',
      deletedCategory: category
    })
  } catch (err) {
    console.error('Delete category error:', err)
    res.status(500).json({ message: err.message })
  }
}


module.exports = {
  createCategory,
  getAllCategories,
  getCategoryByName,
  deleteCategory
  
}