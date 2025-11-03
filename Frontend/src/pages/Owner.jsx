import React, { useEffect, useState, useCallback } from "react";
import { toast } from "react-hot-toast";
import { PlusCircle, Edit, Trash2, Upload, X } from "lucide-react";
import { useProductStore } from "../store/useProductStore";
import { useAuth } from "../context/AuthContext"

// Initial state for the product form
const initialFormData = {
  name: "",
  description: "",
  category: "Cookies",
  price: "",
  stock: "",
  image: null,
};

const Owner = () => {
  // --- Global State & Actions from Zustand ---
  const {
    products,
    loading,
    fetchOwnerProducts,
    addNewProduct,
    updateExistingProduct,
    removeProduct,
  } = useProductStore();

  // ✅ FIX 1: Getting user from useAuth()
  const { user } = useAuth();

  // --- Local Component State ---
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(initialFormData);

  // --- Initial Data Fetch ---
  useEffect(() => {
    // ✅ FIX 2: Conditionally call fetchOwnerProducts only when user and user._id are available
    if (user && user._id) {
      // NOTE: It is best practice for the backend to read the user ID from the JWT token
      // in the Authorization header for protected routes like this, but if your
      // fetchOwnerProducts *requires* the ID as an argument, this is how you pass it:
      fetchOwnerProducts(user._id);
    }
  // ✅ FIX 3: Add user (and fetchOwnerProducts) to the dependency array
  // This ensures the fetch runs once the 'user' object is loaded, even if it starts as null/undefined.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, fetchOwnerProducts]);

  // --- Handlers ---
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const closeForm = useCallback(() => {
    setShowForm(false);
    setIsEditing(false);
    setFormData(initialFormData);
  }, []);

  const handleEdit = (product) => {
    setIsEditing(true);
    setFormData({
      ...product,
      price: product.price.toString(),
      stock: product.stock.toString(),
      image: null, // Clear image field for new upload
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const fd = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        // Exclude _id and null values (except for image which is already handled)
        if (value !== null && key !== "_id") {
          fd.append(key, value);
        }
      });

      let success;
      if (isEditing) {
        // Use global action for UPDATE
        success = await updateExistingProduct(formData._id, fd);
      } else {
        // Use global action for ADD
        success = await addNewProduct(fd);
      }

      // Close form only upon successful API interaction
      if (success) {
        closeForm();
      }

    } catch (error) {
      // Error logging and toast handled within the store
    }
  };

  const handleDelete = async (id) => {
    // Confirmation handled inside the store's action
    await removeProduct(id);
  };

  // --- UI Components ---
  const StockTag = ({ stock }) => {
    let color, text;
    if (stock > 10) {
      color = "bg-green-100 text-green-700";
      text = `In Stock: ${stock}`;
    } else if (stock > 0) {
      color = "bg-yellow-100 text-yellow-700";
      text = `Low Stock: ${stock}`;
    } else {
      color = "bg-red-100 text-red-700";
      text = "Sold Out";
    }
    return <span className={`text-sm font-semibold px-3 py-1 rounded-full ${color}`}>{text}</span>;
  };

  const FormInput = ({ type = "text", name, placeholder, value, onChange, required = true, ...rest }) => (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition shadow-sm"
      {...rest}
    />
  );

  // --- Main Render ---
  // You might also want to add a check for 'user' being null/undefined 
  // and display a loading spinner or redirect to login.
  if (!user) {
    return <div className="text-center py-20 text-gray-600 animate-pulse font-bold">Loading user data...</div>;
  }
  
  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Header and Add Button */}
        <div className="flex justify-between items-center mb-10 border-b pb-4">
          <h2 className="text-4xl font-extrabold text-gray-900">
            Product <span className="text-orange-600">Inventory</span>
          </h2>
          <button
            onClick={() => {
                closeForm(); // Ensure clean state before opening
                setShowForm(true); 
            }}
            className="cp flex items-center space-x-2 px-6 py-3 bg-orange-600 text-white rounded-full font-semibold shadow-lg hover:bg-orange-700 transition transform hover:scale-[1.02]"
            disabled={loading} // Disable if a global action is running
          >
            <PlusCircle size={20} />
            <span>Add New Product</span>
          </button>
        </div>

        {/* Loading State */}
        {loading && products.length === 0 && (
            <div className="text-center py-10">
                <p className="text-gray-500">Loading products...</p>
                {/* Spinner goes here */}
            </div>
        )}

        {/* Product Grid */}
        {products?.length === 0 && !loading ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-md">
            <p className="text-xl font-medium text-gray-500">
              You have no products yet. Click "Add New Product" to start selling!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products?.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-orange-300"
              >
                <div className="relative">
                  <img
                    src={item.image || "/placeholder.jpg"}
                    alt={item.name}
                    className="h-60 w-full object-cover"
                  />
                  <span className="absolute top-3 right-3 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase">
                    {item.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 truncate">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2 min-h-[40px]">
                    {item.description}
                  </p>

                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-2xl font-extrabold text-orange-600">
                        ${item.price}
                      </span>
                    </div>
                    <StockTag stock={item.stock} />
                  </div>

                  <div className="mt-5 flex justify-end space-x-3">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 text-blue-600 bg-blue-50 rounded-full hover:bg-blue-100 transition shadow-sm"
                      title="Edit Product"
                      disabled={loading}
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="p-2 text-red-600 bg-red-50 rounded-full hover:bg-red-100 transition shadow-sm"
                      title="Delete Product"
                      disabled={loading}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal: Add/Edit Product */}
      {showForm && (
        <div className="fixed inset-0 flex justify-center items-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 shadow-2xl w-full max-w-lg transition-all transform scale-100">
            <div className="flex justify-between items-center mb-6 border-b pb-3">
              <h2 className="text-2xl font-bold text-gray-800">
                {isEditing ? "Edit Product" : "Post a New Product"}
              </h2>
              <button
                type="button"
                onClick={closeForm}
                className="text-gray-400 hover:text-gray-600 transition"
                disabled={loading}
              >
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <FormInput name="name" value={formData.name} onChange={handleChange} placeholder="Product Name (e.g., Chocolate Lava Cake)" />

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Short Description (Max 100 characters)"
                required
                rows="3"
                className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition shadow-sm"
                maxLength={100}
              />

              <div className="space-y-4">
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border border-gray-300 px-4 py-3 rounded-xl bg-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition appearance-none shadow-sm"
                >
                  <option value="Cookies">Cookies</option>
                  <option value="Waffles">Waffles</option>
                  <option value="Macarons">Macarons</option>
                  <option value="Snacks">Snacks</option>
                  <option value="Beverages">Beverages</option>
                </select>
                <div className="flex space-x-4">
                  <FormInput
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Price (ETB)"
                    min="0"
                    step="0.01"
                  />
                  <FormInput
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    placeholder="Stock Quantity"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Product Image {isEditing && <span className="text-xs text-gray-500">(Optional to change)</span>}
                </label>
                <label className="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-xl py-4 cursor-pointer hover:bg-orange-50 transition">
                  <Upload size={20} className="mr-2 text-orange-600" />
                  <span className="text-gray-600 font-medium">
                    {formData.image ? formData.image.name : isEditing ? "Choose new file" : "Choose file (Required)"}
                  </span>
                  <input
                    type="file"
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                    required={!isEditing || formData.image instanceof File} // Only required for new products OR if a new file is chosen for edit
                  />
                </label>
              </div>

              <div className="flex justify-end space-x-4 pt-4 border-t mt-6">
                <button
                  type="button"
                  onClick={closeForm}
                  className="px-6 py-3 rounded-xl text-gray-700 bg-gray-100 hover:bg-gray-200 font-medium transition"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading || (!isEditing && !formData.image)} 
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-white font-semibold transition shadow-md ${
                    loading ? "bg-orange-400 cursor-not-allowed" : "bg-orange-600 hover:bg-orange-700"
                  }`}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>{isEditing ? "Updating..." : "Posting..."}</span>
                    </>
                  ) : (
                    <span>{isEditing ? "Save Changes" : "Post Product"}</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Owner;