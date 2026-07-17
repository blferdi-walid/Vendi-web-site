import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000'; // Fixed: backend runs on port 5000

function Products() {
  const [ProductsList, SetProductsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/products`);
        console.log('Fetched products:', response.data);
        SetProductsList(response.data);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to load products');
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    console.log('ProductsList:', ProductsList);
    if (ProductsList.length > 0) {
      console.log('First product images:', ProductsList[0]?.images);
      console.log('First product structure:', ProductsList[0]);
    }
  }, [ProductsList]);

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500">Failed to load products: {error}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-center mt-12 mb-12 text-gray-800">Featured Products</h2>
      {ProductsList.length === 0 ? (
        <p className="text-center text-gray-500">No products available</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {ProductsList.map((product, index) => {
            // Determine the image URL
            let imageUrl = 'https://placehold.co/300x200/png?text=No+Image';
            
            if (product?.images) {
              if (Array.isArray(product.images) && product.images.length > 0) {
                // If images is an array, take the first one
                imageUrl = product.images[0].startsWith('http') 
                  ? product.images[0] 
                  : `${API_BASE_URL}${product.images[0]}`;
              } else if (typeof product.images === 'string') {
                // If images is a string
                imageUrl = product.images.startsWith('http')
                  ? product.images
                  : `${API_BASE_URL}${product.images}`;
              }
            }

            return (
              <div
                key={product._id || index}
                className="flex flex-col gap-3 border border-gray-300 p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white"
              >
                <div className="relative overflow-hidden rounded-md bg-gray-100">
                  <img
                    src={imageUrl}
                    alt={product?.name || 'Product'}
                    className="w-full h-48 object-cover rounded-md hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      console.log('Image load error for product:', product?.name);
                      console.log('Attempted URL:', imageUrl);
                      e.target.src = 'https://placehold.co/300x200/png?text=No+Image';
                    }}
                  />
                  {product?.stock === 0 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-semibold">Out of Stock</span>
                    </div>
                  )}
                </div>
                
                <h6 className="font-semibold text-gray-800 truncate" title={product?.name}>
                  {product?.name || 'Unnamed Product'}
                </h6>
                
                <span className="text-sm text-gray-500">
                  {typeof product?.category === 'object'
                    ? product?.category?.name || 'Uncategorized'
                    : product?.category || 'Uncategorized'}
                </span>
                
                <div className="flex items-center justify-between mt-auto">
                  <strong className="text-lg text-indigo-600">
                    ${product?.price?.toFixed(2) || '0.00'}
                  </strong>
                  <button className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition-colors text-sm">
                    Add to Cart
                  </button>
                </div>
                
                {product?.stock > 0 && product?.stock < 10 && (
                  <p className="text-xs text-orange-500">
                    Only {product.stock} left in stock
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Products;
