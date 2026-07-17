import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AllPRoducts() {
  const [ProductsList, SetProductsList] = useState([]);
  const [error, setError] = useState();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log(
          'Fetching products from: http://localhost:3000/api/products'
        );

        const response = await axios.get('http://localhost:3000/api/products');
        console.log('Response status:', response.status);
        console.log('Response data:', response.data);

        const list = Array.isArray(response.data)
          ? response.data
          : (response.data?.products ?? []);
        SetProductsList(list);
      } catch (err) {
        console.error('Fetch error:', err);
        console.error('Error response:', err.response?.data);
        console.error('Error status:', err.response?.status);
        setError(
          err.response?.data?.message ||
            err.message ||
            'Failed to load products'
        );
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    console.log('ProductsList updated:', ProductsList);
    if (ProductsList.length > 0) {
      console.log('First product:', ProductsList[0]);
      console.log('First product images:', ProductsList[0]?.images);
    }
  }, [ProductsList]);

  if (loading) {
    return <div className="p-4 text-center">Loading products...</div>;
  }

  if (error) {
    return (
      <div className="p-4">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <strong>Error:</strong> {error}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">
        All Products ({ProductsList.length})
      </h2>

      {ProductsList.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No products found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {ProductsList.map((product, index) => {
            // Debug image path
            const imagePath = product?.images;
            const imageUrl = imagePath
              ? `http://localhost:3000${imagePath}`
              : null;
            console.log(`Product ${index} image:`, { imagePath, imageUrl });

            return (
              <div
                key={product._id || index}
                className="flex flex-col gap-3 border border-gray-300 p-4 rounded-lg shadow-sm"
              >
                <img
                  src={
                    imageUrl ||
                    'https://via.placeholder.com/300x200?text=No+Image'
                  }
                  alt={product.name}
                  onError={(e) => {
                    e.target.src =
                      'https://placehold.co/300x200/png?text=No+Image';
                  }}
                />

                <h6 className="font-semibold">
                  {product?.name || 'Unnamed Product'}
                </h6>
                <span className="text-sm text-gray-500">
                  {typeof product?.category === 'object'
                    ? product?.category?.name || 'No category'
                    : product?.category || 'No category'}
                </span>
                <strong className="text-lg">${product?.price || '0.00'}</strong>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default AllPRoducts;
