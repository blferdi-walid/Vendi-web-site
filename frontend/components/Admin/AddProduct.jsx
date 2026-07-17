import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AddProduct() {
  const [category, SetCategory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState('');
  const [preview, setPreview] = useState(null);
  const [form, Setform] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    user: '', // Changed from userId to user to match backend
    image: null, // Changed from "images" to "image"
    isFeaured: false,
    discountPercentage: '',
    isOnSale: false,
  });

  useEffect(() => {
    const fetchCats = async () => {
      setLoading(true);
      try {
        const response = await axios.get('http://localhost:3000/api/categories');
        SetCategory(response.data);
      } catch (err) {
        console.error('Failed to load categories', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCats();
  }, []);

  const onChange = (e) => {
    const { name, type, value, checked, files } = e.target;
    if (type === 'file') {
      const file = files?.[0] || null;
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        reader.readAsDataURL(file);
      }
      Setform((p) => ({ ...p, [name]: file }));
    } else if (type === 'checkbox') {
      Setform((p) => ({ ...p, [name]: checked }));
    } else {
      Setform((p) => ({ ...p, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMsg('');

    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => {
        if (form[key] !== null && form[key] !== '') {
          formData.append(key, form[key]);
        }
      });

      const response = await axios.post('http://localhost:3000/api/products', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMsg(`Product created successfully! ID: ${response.data?.product?._id || 'N/A'}`);
      Setform({
        name: '',
        description: '',
        price: '',
        category: '',
        stock: '',
        user: '', 
        image: null,
        isFeaured: false,
        discountPercentage: '',
        isOnSale: false,
      });
      setPreview(null);
    } catch (error) {
      console.error('Error creating product:', error);
      setMsg('Error creating product: ' + (error.response?.data?.message || error.message));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Add New Product</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Name *</label>
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-300"
              placeholder="Product name"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Price *</label>
            <input
              type="number"
              name="price"
              min="0"
              step="0.01"
              value={form.price}
              onChange={onChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-300"
              placeholder="e.g. 19.99"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Stock *</label>
            <input
              type="number"
              name="stock"
              min="0"
              step="1"
              value={form.stock}
              onChange={onChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-300"
              placeholder="e.g. 20"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Category *</label>
            <select
              name="category"
              value={form.category}
              onChange={onChange}
              disabled={loading}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-300 bg-white"
              required
            >
              <option value="">{loading ? 'Loading...' : 'Select category'}</option>
              {category?.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1">Discount Percent</label>
            <input
              type="number"
              name="discountPercentage"
              min="0"
              max="100"
              step="1"
              value={form.discountPercentage}
              onChange={onChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-300"
              placeholder="e.g. 10"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm mb-1">Description *</label>
            <textarea
              name="description"
              value={form.description}
              onChange={onChange}
              rows="4"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-300"
              placeholder="Product description"
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm mb-1">Cover Image</label>
            <input
              type="file"
              name="image" 
              accept="image/*"
              onChange={onChange}
              className="block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200"
            />
            {/* Checkboxes for isOnSale and isFeatured */}
            <div className="flex gap-6 mt-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="isOnSale"
                  checked={form.isOnSale}
                  onChange={onChange}
                  className="mr-2"
                />
                <span className="text-sm">On Sale</span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="isFeaured"
                  checked={form.isFeaured}
                  onChange={onChange}
                  className="mr-2"
                />
                <span className="text-sm">Featured</span>
              </label>
            </div>

            {/* Preview */}
            {preview && (
              <div className="mt-3">
                <p className="text-sm text-slate-500 mb-1">Preview:</p>
                <img
                  src={preview}
                  alt="preview"
                  className="h-40 w-40 object-cover rounded-lg border border-slate-200"
                />
              </div>
            )}
          </div>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center whitespace-nowrap justify-center rounded-lg bg-slate-900 text-white px-4 py-2 text-sm font-medium hover:bg-slate-800 disabled:opacity-60"
        >
          {submitting ? 'Submitting...' : 'Create Product'}
        </button>
        {msg && <p className="text-sm mt-2">{msg}</p>}
      </form>
    </div>
  );
}

export default AddProduct;