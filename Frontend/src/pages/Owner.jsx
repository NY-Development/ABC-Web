import React, { useEffect, useState, useCallback } from "react";
import { toast } from "react-hot-toast";
import { PlusCircle, Edit, Trash2, Upload, X } from "lucide-react";
import { useProductStore } from "../store/productStore";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../store/themeStore";

const initialFormData = {
  name: "",
  description: "",
  category: "Cookies",
  price: "",
  availableQuantity: "",
  size: "",
  color: "",
  shape: "",
  image: null,
};

const Owner = () => {
  const {
    products,
    loading,
    fetchOwnerProducts,
    addNewProduct,
    updateExistingProduct,
    removeProduct,
  } = useProductStore();

  const { user } = useAuth();
  const { isDark } = useTheme();

  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    if (user && user._id) {
      fetchOwnerProducts(user._id);
    }
  }, [user, fetchOwnerProducts]);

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
      availableQuantity: product.availableQuantity.toString(),
      image: null,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formDataToSend = new FormData();
    // formDataToSend.append("ownerId", user?._id);
    formDataToSend.append("name", formData.name);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("category", formData.category);
    formDataToSend.append("price", formData.price);
    formDataToSend.append("availableQuantity", formData.availableQuantity); // Corrected

    if (formData.image) {
      formDataToSend.append("image", formData.image);
    }

    try {
      if (isEditing) {
        await updateExistingProduct(formData._id, formDataToSend);
      } else {
        await addNewProduct(formDataToSend);
      }

      closeForm();
      toast.success(isEditing ? "Product updated successfully!" : "Product added successfully!");
      
    } catch (error) {
      console.error("Error during submit:", error);
      toast.error(error.response?.data?.message || "Something went wrong!");
    }
  };

  const handleDelete = async (id) => {
    await removeProduct(id);
  };

  const StockTag = ({ availableQuantity }) => {
    let color, text;

    if (availableQuantity === 0) {
      color = "bg-gray-100 text-gray-700"; // Unavailable
      text = "Unavailable";
    } else if (availableQuantity > 10) {
      color = "bg-green-100 text-green-700"; // In Stock
      text = `In Stock: ${availableQuantity}`;
    } else {
      color = "bg-red-100 text-red-700"; // Low Stock
      text = `Low Stock: ${availableQuantity}`;
    }

    return <span className={`text-sm font-semibold px-3 py-1 rounded-full ${color}`}>{text}</span>;
  };

  if (!user) {
    return <div className="text-center py-20 text-gray-600 animate-pulse font-bold">Loading user data...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-10 border-b pb-4">
          <h2 className="text-4xl font-extrabold text-gray-900">
            Product <span className="text-orange-600">Inventory</span>
          </h2>
          {products?.length > 0 && <button
            onClick={() => {
                closeForm();
                setShowForm(true); 
            }}
            className="cp flex items-center space-x-2 px-6 py-3 bg-orange-600 text-white rounded-full font-semibold shadow-lg hover:bg-orange-700 transition transform hover:scale-[1.02]"
            disabled={loading}
          >
            <PlusCircle size={20} />
            <span>Add New Product</span>
          </button>}
        </div>

        {loading && products.length === 0 && (
            <div className="text-center py-10">
                <p className="text-gray-500">Loading products...</p>
            </div>
        )}

        {products?.length === 0 && !loading ? (
          <div className="flex flex-col items-center space-y-4 justify-center py-20 px-4 bg-white rounded-xl shadow-md">
            <p className="text-xl font-medium text-gray-500">
              You have no products yet. Click "Add New Product" to start selling!
            </p>
              {products?.length === 0 && <button
                onClick={() => {
                    closeForm();
                    setShowForm(true); 
                }}
                className="cp flex items-center space-x-2 px-6 py-3 bg-orange-600 text-white rounded-full font-semibold shadow-lg hover:bg-orange-700 transition transform hover:scale-[1.02]"
                disabled={loading}
              >
                <PlusCircle size={20} />
                <span>Add New Product</span>
              </button>}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products?.map((item) => (
              <div
                key={item?._id}
                className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-orange-300"
              >
                <div className="relative">
                  <img
                    src={item?.image || "/home.png"}
                    alt={item?.name}
                    className="h-60 w-full object-cover"
                  />
                  <span className="absolute top-3 right-3 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase">
                    {item?.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 truncate">
                    {item?.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2 min-h-[40px]">
                    {item?.description}
                  </p>

                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-2xl font-extrabold text-orange-600">
                        ${item?.price}
                      </span>
                    </div>
                    <StockTag availableQuantity={item?.availableQuantity} />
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
                      onClick={() => handleDelete(item?._id)}
                      className="p-2 text-red-600 bg-red-50 rounded-full hover:bg-red-100 transition shadow-sm"
                      title="Delete Product"
                      disabled={loading}
                    >
                      <Trash2 size={18} />
                    </button>
                    <button
                      className={`p-2 text-green-600 ${item?.availableQuantity === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-green-50 hover:bg-green-100'} rounded-full transition shadow-sm`}
                      title="Order Product"
                      disabled={item?.availableQuantity === 0}
                    >
                      Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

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
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Product Name (e.g., Chocolate Lava Cake)"
                required
                className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition shadow-sm"
              />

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
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Price (ETB)"
                    min="0"
                    step="0.01"
                    className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition shadow-sm"
                    required
                  />
                  <input
                    type="number"
                    name="availableQuantity"
                    value={formData.availableQuantity}
                    onChange={handleChange}
                    placeholder="Available Quantity"
                    min="0"
                    step="1"
                    className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition shadow-sm"
                    required
                  />
                </div>
                <div className="flex space-x-4">
                  <input
                    type="text"
                    name="size"
                    value={formData.size}
                    onChange={handleChange}
                    placeholder="Size (e.g., Medium)"
                    className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition shadow-sm"
                    required
                  />
                  <input
                    type="text"
                    name="color"
                    value={formData.color}
                    onChange={handleChange}
                    placeholder="Color (e.g., Red)"
                    className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition shadow-sm"
                    required
                  />
                  <input
                    type="text"
                    name="shape"
                    value={formData.shape}
                    onChange={handleChange}
                    placeholder="Shape (e.g., Round)"
                    className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition shadow-sm"
                    required
                  />
                </div>
              </div>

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
                    required={!isEditing || formData.image instanceof File}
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