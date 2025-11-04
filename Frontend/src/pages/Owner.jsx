import React, { useEffect, useState, useCallback } from "react";
import { toast } from "react-hot-toast";
import { PlusCircle, Edit, Trash2, Upload, X } from "lucide-react";
import { useProductStore } from "../store/productStore";
import { useAuth } from "../context/AuthContext";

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

  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [deleteModal, setDeleteModal] = useState({ show: false, id: null });
  const [filteredCategory, setFilteredCategory] = useState("All");

  useEffect(() => {
    if (user && user._id) {
      fetchOwnerProducts(user._id);
    }
  }, [user, fetchOwnerProducts]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleFileChange = (e) => setFormData({ ...formData, image: e.target.files[0] });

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

    formDataToSend.append("name", formData.name);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("category", formData.category);
    formDataToSend.append("price", formData.price);
    formDataToSend.append("availableQuantity", formData.availableQuantity);
    formDataToSend.append("size", formData.size);
    formDataToSend.append("color", formData.color);
    formDataToSend.append("shape", formData.shape);
    if (formData.image) formDataToSend.append("image", formData.image);

    try {
      if (isEditing) {
        await updateExistingProduct(formData._id, formDataToSend);
        toast.success("Product updated successfully!");
      } else {
        await addNewProduct(formDataToSend);
        toast.success("Product added successfully!");
      }
      closeForm();
    } catch (error) {
      console.error("Submit Error:", error);
      toast.error(error.response?.data?.message || "Something went wrong!");
    }
  };

  const confirmDelete = (id) => setDeleteModal({ show: true, id });
  const handleDelete = async () => {
    await removeProduct(deleteModal.id);
    toast.success("Product deleted.");
    setDeleteModal({ show: false, id: null });
  };

  const StockTag = ({ availableQuantity }) => {
    let color, text;
    if (availableQuantity === 0) {
      color = "bg-gray-100 text-gray-700";
      text = "Unavailable";
    } else if (availableQuantity > 10) {
      color = "bg-green-100 text-green-700";
      text = `In Stock: ${availableQuantity}`;
    } else {
      color = "bg-red-100 text-red-700";
      text = `Low Stock: ${availableQuantity}`;
    }
    return <span className={`text-sm font-semibold px-3 py-1 rounded-full ${color}`}>{text}</span>;
  };

  const handleCategoryChange = (e) => {
    setFilteredCategory(e.target.value);
  };

  const filteredProducts = filteredCategory === "All" 
    ? products 
    : products.filter(product => product.category === filteredCategory);

  if (!user) return <div className="text-center py-20 text-gray-600 font-bold">Loading user...</div>;

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-10 border-b pb-4">
          <h2 className="text-4xl font-extrabold text-gray-900">
            Product <span className="text-orange-600">Inventory</span>
          </h2>
          {filteredProducts.length > 0 && <button
            onClick={() => {
              closeForm();
              setShowForm(true);
            }}
            className="cp flex items-center space-x-2 px-6 py-3 bg-orange-600 text-white rounded-full font-semibold shadow-lg hover:bg-orange-700 transition"
            disabled={loading}
          >
            <PlusCircle size={20} />
            <span>Add New Product</span>
          </button>}
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <select
            value={filteredCategory}
            onChange={handleCategoryChange}
            className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-orange-500"
          >
            <option value="All">All Categories</option>
            <option value="Cake">Cake</option>
            <option value="Cookies">Cookies</option>
            <option value="Waffles">Waffles</option>
            <option value="Macarons">Macarons</option>
            <option value="Snacks">Snacks</option>
            <option value="Beverages">Beverages</option>
          </select>
        </div>

        {loading && !products.length && <p className="text-center py-10 text-gray-500">Loading...</p>}

        {filteredProducts.length === 0 && !loading ? (
          <div className="flex flex-col items-center py-20 bg-white rounded-xl shadow-md">
            <p className="text-xl text-gray-500 mb-4">You have no products yet.</p>
            <button
              onClick={() => {
                closeForm();
                setShowForm(true);
              }}
              className="cp flex items-center justify-center space-x-2 px-6 py-3 bg-orange-600 text-white rounded-full font-semibold shadow-lg hover:bg-orange-700 transition"
            >
              <PlusCircle size={20} />
              <span>Add Product</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all"
              >
                <div className="relative">
                  <img src={item.image || "/placeholder.png"} alt={item.name} className="h-60 w-full object-cover" />
                  <span className="absolute top-3 right-3 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 truncate">{item.name}</h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t">
                    <span className="text-2xl font-extrabold text-orange-600">${item.price}</span>
                    <StockTag availableQuantity={item.availableQuantity} />
                  </div>

                  <div className="mt-5 flex justify-end space-x-3">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 text-orange-600 bg-orange-50 rounded-full hover:bg-orange-100 transition shadow-sm"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => confirmDelete(item._id)}
                      className="p-2 text-red-600 bg-red-50 rounded-full hover:bg-red-100 transition shadow-sm"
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

      {/* Delete Confirmation Modal */}
      {deleteModal.show && (
        <div className="fixed inset-0 backdrop-blur-xs flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl text-center">
            <h3 className="text-xl font-bold mb-4">Delete this product?</h3>
            <p className="text-gray-500 mb-6">This action cannot be undone.</p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setDeleteModal({ show: false, id: null })}
                className="cp px-5 py-2 bg-gray-200 rounded-lg font-medium hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="cp px-5 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 flex justify-center items-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 shadow-2xl w-full max-w-lg">
            <div className="flex justify-between items-center mb-6 border-b pb-3">
              <h2 className="text-2xl font-bold text-gray-800">
                {isEditing ? "Edit Product" : "Add Product"}
              </h2>
              <button onClick={closeForm} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Product name"
                required
                className="w-full border px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500"
              />
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Description"
                rows="3"
                required
                className="w-full border px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500"
              />
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full border px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500"
              >
                <option value="Cake">Cake</option>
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
                  placeholder="Price"
                  min="0"
                  step="0.01"
                  required
                  className="w-full border px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="number"
                  name="availableQuantity"
                  value={formData.availableQuantity}
                  onChange={handleChange}
                  placeholder="Qty"
                  min="0"
                  required
                  className="w-full border px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex space-x-3">
                <input
                  type="text"
                  name="size"
                  value={formData.size}
                  onChange={handleChange}
                  placeholder="Size"
                  required
                  className="w-full border px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="text"
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  placeholder="Color"
                  required
                  className="w-full border px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="text"
                  name="shape"
                  value={formData.shape}
                  onChange={handleChange}
                  placeholder="Shape"
                  required
                  className="w-full border px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <label className="block mt-3">
                <span className="text-gray-700 font-medium mb-2 block">
                  Product Image {isEditing && <span className="text-xs text-gray-500">(optional)</span>}
                </span>
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept="image/*"
                  className="block w-full text-sm border rounded-lg file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-white file:bg-orange-600 hover:file:bg-orange-700"
                  required={!isEditing}
                />
              </label>

              <div className="flex justify-end space-x-4 pt-4 border-t mt-6">
                <button onClick={closeForm} type="button" className="px-6 py-3 rounded-xl bg-gray-100">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 bg-orange-600 text-white rounded-xl hover:bg-orange-700 font-semibold"
                >
                  {isEditing ? "Save Changes" : "Add Product"}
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