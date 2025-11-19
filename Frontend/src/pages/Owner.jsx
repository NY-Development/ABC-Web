import React, { useEffect, useState, useCallback } from "react";
import { toast } from "react-hot-toast";
import { 
    PlusCircle, 
    Edit, 
    Trash2, 
    X, 
    Loader2 // 👈 Added Loader2 for loading state
} from "lucide-react"; 
import { useProductStore } from "../store/productStore";
import { useAuth } from "../context/AuthContext";
import { useOrderStore } from "../store/orderStore";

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

  const { fetchCustomerOrders } = useOrderStore();
  const { user } = useAuth();

  const [orders, setOrders] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [deleteModal, setDeleteModal] = useState({ show: false, id: null });
  const [filteredCategory, setFilteredCategory] = useState("All");

  // Fetch products and orders
  useEffect(() => {
    if (user && user._id) {
      fetchOwnerProducts(user._id);
      fetchCustomerOrders()
        .then((res) => setOrders(res))
        .catch(() => toast.error("Failed to fetch orders."));
    }
  }, [user, fetchOwnerProducts, fetchCustomerOrders]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (e) =>
    setFormData({ ...formData, image: e.target.files[0] });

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
    e.preventDefault(); // 👈 This prevents the default page reload
    const formDataToSend = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      if (key !== "image" && value) formDataToSend.append(key, value);
    });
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

  // Delete with order check
  const confirmDelete = (id) => {
    const activeOrder = orders?.some(
      (order) =>
        order.product?._id === id &&
        (order.status === "pending" || order.status === "in-progress")
    );

    if (activeOrder) {
      toast.error(
        "You can't delete this product because an ordering process hasn't been completed."
      );
      return;
    }

    setDeleteModal({ show: true, id });
  };

  const handleDelete = async () => {
    try {
      await removeProduct(deleteModal.id);
    } catch (error) {
      toast.error("Failed to delete product.");
    } finally {
      setDeleteModal({ show: false, id: null });
    }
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
    return (
      <span className={`text-sm font-semibold px-3 py-1 rounded-full ${color}`}>
        {text}
      </span>
    );
  };

  const filteredProducts =
    filteredCategory === "All"
      ? products
      : products.filter((p) => p.category === filteredCategory);

  if (!user)
    return (
      <div className="text-center py-20 text-gray-600 font-bold">
        Loading user...
      </div>
    );

  if (!user?.ownerInfo?.companyVerified) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
        <div className="bg-white border border-gray-300 rounded-lg shadow-lg p-6 max-w-md text-center">
          <h2 className="text-xl font-semibold text-orange-600 mb-4">
            Verification in Progress
          </h2>
          <p className="text-gray-700">
            Your company information is currently being reviewed by our admin
            team. Please wait for a notification through your email and phone.
            Thank you for your patience!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-10 border-b pb-4">
          <h2 className="text-4xl font-extrabold text-gray-900">
            Product <span className="text-orange-600">Inventory</span>
          </h2>
          {(filteredProducts.length > 0 || !loading) && (
            <button
              onClick={() => {
                closeForm();
                setShowForm(true);
              }}
              className="cp flex items-center space-x-2 px-6 py-3 bg-orange-600 text-white rounded-full font-semibold shadow-lg hover:bg-orange-700 transition"
              disabled={loading}
            >
              <PlusCircle size={20} />
              <span>Add New Product</span>
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <select
            value={filteredCategory}
            onChange={(e) => setFilteredCategory(e.target.value)}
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

        {/* Product Cards */}
        {loading && !products.length && (
          <p className="text-center py-10 text-gray-500">Loading...</p>
        )}

        {filteredProducts.length === 0 && !loading ? (
          <div className="flex flex-col items-center py-20 bg-white rounded-xl shadow-md">
            <p className="text-xl text-gray-500 mb-4">
              You have no products yet.
            </p>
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
                  <img
                    src={item.image || "/placeholder.png"}
                    alt={item.name}
                    className="h-60 w-full object-cover"
                  />
                  <span className="absolute top-3 right-3 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 truncate">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t">
                    <span className="text-2xl font-extrabold text-orange-600">
                      ${item.price}
                    </span>
                    <StockTag availableQuantity={item.availableQuantity} />
                  </div>

                  <div className="mt-5 flex justify-end space-x-3">
                    <button
                      onClick={() => handleEdit(item)}
                      className="cp p-2 text-orange-600 bg-orange-50 rounded-full hover:bg-orange-100 transition shadow-sm"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => confirmDelete(item._id)}
                      className="cp p-2 text-red-600 bg-red-50 rounded-full hover:bg-red-100 transition shadow-sm"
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

      {/* 🚀 MISSING PRODUCT FORM MODAL (ADDED HERE) 🚀 */}
      {showForm && (
        <div className="fixed inset-0 backdrop-blur-xs flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={closeForm}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition"
              aria-label="Close form"
            >
              <X size={24} />
            </button>
            <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">
              {isEditing ? "Edit Product" : "Add New Product"}
            </h3>

            {/* 👇 handleSubmit is bound here to the form's submission event 👇 */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* 1. Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-3 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>

              {/* 2. Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-3 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>

              {/* 3. Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-3 focus:ring-orange-500 focus:border-orange-500 bg-white"
                >
                  <option value="Cookies">Cookies</option>
                  <option value="Cake">Cake</option>
                  <option value="Waffles">Waffles</option>
                  <option value="Macarons">Macarons</option>
                  <option value="Snacks">Snacks</option>
                  <option value="Beverages">Beverages</option>
                </select>
              </div>

              {/* 4. Price & Quantity (Inline Group) */}
              <div className="flex space-x-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700">Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    min="0"
                    step="0.01"
                    className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-3 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700">Available Quantity</label>
                  <input
                    type="number"
                    name="availableQuantity"
                    value={formData.availableQuantity}
                    onChange={handleChange}
                    required
                    min="0"
                    step="1"
                    className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-3 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              </div>

              {/* 5. Attributes (Size, Color, Shape) */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Size</label>
                  <input
                    type="text"
                    name="size"
                    value={formData.size}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-3 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Color</label>
                  <input
                    type="text"
                    name="color"
                    value={formData.color}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-3 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Shape</label>
                  <input
                    type="text"
                    name="shape"
                    value={formData.shape}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-3 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              </div>

              {/* 6. Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {isEditing ? "Update Image (Optional)" : "Product Image"}
                </label>
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleFileChange}
                  required={!isEditing}
                  className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
                />
                {isEditing && (
                  <p className="mt-2 text-xs text-gray-500">
                    Leave blank to keep the current image.
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-orange-600 text-white font-bold rounded-xl shadow-lg hover:bg-orange-700 transition duration-300 disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  {loading && <Loader2 className="animate-spin w-5 h-5" />}
                  <span>{isEditing ? "Save Changes" : "Add Product"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Delete Confirmation Modal (your existing code) */}
      {deleteModal.show && (
        <div className="fixed inset-0 backdrop-blur-xs flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl text-center">
            <h3 className="text-xl font-bold mb-4">Delete this product?</h3>
            <p className="text-gray-500 mb-6">
              This action cannot be undone.
            </p>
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
    </div>
  );
};

export default Owner;