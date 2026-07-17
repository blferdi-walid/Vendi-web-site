const cart = require('../models/Cart.model');
const Product = require('../models/Product.model');


// Add item to cart
const addtoCart = async(req, res)=>{
  try {
    const {Product , quantity} = req.body;
    if(!Product) return res.status(400).json({message: 'Product id is required'});
    if(!quantity || quantity < 1) return res.status(400).json({message: 'Quantity must be at least 1'});
    const prod = await Product.findById(Product);
    if(!prod) return res.status(404).json({message: 'Product not found'});
    if(prod.stock < quantity) return res.status(400).json({message: 'Insufficient stock'});
    let userCart = await cart.findOne({user: req.user.id});
    if(!userCart){
      userCart = new cart({user: req.user.id, items: []});
    }
    

  }catch (err) {
    res.status(500).json({ message: err.message })
  }
}