// src/pages/Owner.jsx (Cleaned and Updated)

import React, { useEffect, useState, useCallback } from "react";
import { toast } from "react-hot-toast";
import { 
    PlusCircle, 
    Loader2 
} from "lucide-react"; 
import { useProductStore } from "../store/productStore";
import { useAuth } from "../context/AuthContext";
import { useOrderStore } from "../store/orderStore";

// Import the new components
import ProductCardItem from "../components/ProductCardItem";
import ProductFormModal from "../components/ProductFormModal";
import AdvertisingModal from "../components/AdvertisingModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";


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

    // Advertising State
    const [advertisingModal, setAdvertisingModal] = useState({ show: false, product: null });
    const [adEndDate, setAdEndDate] = useState('');
    const [adCost, setAdCost] = useState(0);
    const [isSubmittingAd, setIsSubmittingAd] = useState(false); 

    // Fetch products and orders
    useEffect(() => {
        if (user && user._id) {
            fetchOwnerProducts(user._id);
            fetchCustomerOrders()
                .then((res) => setOrders(res))
                .catch(() => toast.error("Failed to fetch orders."));
        }
    }, [user, fetchOwnerProducts, fetchCustomerOrders]);

    // --- Product Form Handlers ---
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
        e.preventDefault();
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
    // ----------------------------
    
    // --- Delete Handlers ---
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
            toast.success("Product deleted successfully!");
        } catch (error) {
            toast.error("Failed to delete product.");
        } finally {
            setDeleteModal({ show: false, id: null });
        }
    };
    // ----------------------
    
    // --- Advertising Handlers ---
    const openAdvertisingModal = (product) => {
        setAdvertisingModal({ show: true, product });
        setAdEndDate('');
        setAdCost(0);
    };

    const closeAdvertisingModal = () => {
        setAdvertisingModal({ show: false, product: null });
        setAdEndDate('');
        setAdCost(0);
        setIsSubmittingAd(false);
    };

    const handleAdDateChange = (e) => {
        const endDateString = e.target.value;
        setAdEndDate(endDateString);
        
        if (endDateString) {
            const startDate = new Date();
            startDate.setHours(0, 0, 0, 0); 
            const endDate = new Date(endDateString);
            endDate.setHours(0, 0, 0, 0); 

            // Calculate days: difference + 1 day (to include today)
            const timeDiff = endDate.getTime() - startDate.getTime();
            let dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
            
            dayDiff = Math.max(0, dayDiff); 
            
            setAdCost(dayDiff * 5); // 5 Birr per day
        } else {
            setAdCost(0);
        }
    };

    const handleAdvertiseSubmit = async (e) => {
        e.preventDefault();
        if (adCost <= 0) {
            toast.error("Please select a valid end date to proceed.");
            return;
        }
        
        setIsSubmittingAd(true);
        
        try {
            // --- Placeholder for Actual API Call ---
            // Connect to your actual advertisement API here
            await new Promise(resolve => setTimeout(resolve, 1500)); 
            
            toast.success(`'${advertisingModal.product.name}' is scheduled for advertising until ${new Date(adEndDate).toLocaleDateString()} for ${adCost} Birr!`);

            // --- End Placeholder ---

            closeAdvertisingModal();
        } catch (error) {
            console.error("Advertising Error:", error);
            toast.error(error.response?.data?.message || "Failed to submit advertisement request.");
        } finally {
            setIsSubmittingAd(false);
        }
    };
    // -----------------------------

    const filteredProducts =
        filteredCategory === "All"
            ? products
            : products.filter((p) => p.category === filteredCategory);


    // --- Early Return Conditions ---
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

    // --- Main Render ---
    return (
        <div className="min-h-screen bg-gray-50 pb-16">
            <main className="max-w-7xl mx-auto px-4 py-12">
                
                {/* Header and Add Button */}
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
                        className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-orange-500 bg-white"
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

                {/* Product Grid */}
                {loading && !products.length ? (
                    <p className="text-center py-10 text-gray-500">
                        <Loader2 className="animate-spin text-orange-500 mx-auto" size={32} />
                        Loading...
                    </p>
                ) : filteredProducts.length === 0 && !loading ? (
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
                            <ProductCardItem
                                key={item._id}
                                product={item}
                                onEdit={handleEdit}
                                onDelete={confirmDelete}
                                onAdvertise={openAdvertisingModal}
                            />
                        ))}
                    </div>
                )}
            </main>

            {/* --- Modals (Components) --- */}
            
            {/* Product Add/Edit Form Modal */}
            <ProductFormModal
                isOpen={showForm}
                onClose={closeForm}
                isEditing={isEditing}
                formData={formData}
                handleChange={handleChange}
                handleFileChange={handleFileChange}
                handleSubmit={handleSubmit}
                loading={loading}
            />
            
            {/* Advertising Modal */}
            <AdvertisingModal
                product={advertisingModal.product}
                isOpen={advertisingModal.show}
                onClose={closeAdvertisingModal}
                handleSubmit={handleAdvertiseSubmit}
                adEndDate={adEndDate}
                handleAdDateChange={handleAdDateChange}
                adCost={adCost}
                loading={isSubmittingAd}
            />

            {/* Delete Confirmation Modal */}
            <DeleteConfirmationModal
                isOpen={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, id: null })}
                onConfirm={handleDelete}
            />

        </div>
    );
};

export default Owner;