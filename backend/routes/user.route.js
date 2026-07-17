const express = require('express')
const userControler = require('../controllers/user.Controlller')
const auth = require('../auth/middelware'); // Fixed path spelling

const router = express.Router()

// Public routes
router.post('/register', userControler.registerUser);
router.post('/signin', userControler.signInUser);
router.post('/signout', userControler.signOut);

// Protected routes (require authentication)
router.get('/',userControler.getAllUsers); // Admin only
router.get('/:id', userControler.getUserById); // Owner or admin
router.put('/:id', userControler.updateUser); // Owner or admin
router.put('/:id/password', userControler.updatePassword); // Owner or admin
router.delete('/:id', userControler.deleteUser); // Admin only
router.put('/:id/role', userControler.updateUserRole); // Admin only

module.exports = router