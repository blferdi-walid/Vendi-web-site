import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AddCategory() {
  const [category, SetCategory] = useState([]);
  const [error, setError] = useState();
  const [loading, setLoading] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:3000/api/categories');
        console.log('Response status:', response.status);
        console.log('Response data:', response.data);
        
        const list = Array.isArray(response.data) ? response.data : response.data?.categories ?? [];
        SetCategory(list);
      } catch (err) {
        console.error('Fetch error:', err);
        console.error('Error response:', err.response?.data);
        console.error('Error status:', err.response?.status);
        setError(err.response?.data?.message || err.message || 'Failed to load categories');
      } finally {
        setLoading(false);
      }
    };
    fetchCategory();
  }, []);

  useEffect(() => {
    console.log(category);
  }, [category]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) {
      setMessage('Category name is required');
      return;
    }

    try {
      const response = await axios.post('http://localhost:3000/api/categories', {
        name: newCategoryName.trim()
      });
      setMessage('Category added successfully!');
      setNewCategoryName('');
      SetCategory(prev => [...prev, response.data]);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to create category');
    }
  };

const handleDelete = async (categoryId, categoryName) => {
  // Show confirmation dialog
  if (!window.confirm(`Are you sure you want to delete "${categoryName}"?`)) {
    return;
  }

  try {
    // Make DELETE request to backend
    await axios.delete(`http://localhost:3000/api/categories/${categoryId}`);
    
    // Remove the deleted category from the state
    SetCategory(prev => prev.filter(cat => cat._id !== categoryId));
    
    // Show success message
    setMessage(`Category "${categoryName}" deleted successfully!`);
    
    // Clear any previous errors
    setError(null);
    
    console.log(`Category ${categoryName} (ID: ${categoryId}) deleted successfully`);
  } catch (err) {
    console.error('Delete category error:', err);
    console.error('Error response:', err.response?.data);
    
    // Show error message
    setError(err.response?.data?.message || err.message || `Failed to delete category "${categoryName}"`);
    
    // Clear any previous success messages
    setMessage('');
  }
};

  return (
    <>
      {/* Add Category Form */}
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Add New Category</h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}
        
        {message && (
          <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="categoryName" className="block text-sm font-medium text-gray-700 mb-2">
              Category Name
            </label>
            <input
              type="text"
              id="categoryName"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter category name"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Add Category
          </button>
        </form>
      </div>

      {/* Categories List */}
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
        <h3 className="text-xl font-semibold mb-4 text-center">Categories List</h3>
        
        {loading ? (
          <div className="text-center py-4">Loading...</div>
        ) : category.length === 0 ? (
          <div className="text-center py-4 text-gray-500">No categories found</div>
        ) : (
          <div className="space-y-2">
            {category.map((cat) => (
              <div key={cat._id} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                <span className="text-gray-800">{cat.name}</span>
                <button 
                  onClick={() => handleDelete(cat._id, cat.name)}
                  className="text-red-600 hover:text-red-800"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default AddCategory;