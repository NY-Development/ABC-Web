import React, { useEffect } from "react";
import { useProductStore } from "../store/productStore";
import ProductCard from "../components/ProductCard";
import { Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useParams } from "react-router-dom";

const OwnerProducts = () => {
  const { user } = useAuth();
  const { products, loading, fetchOwnerProducts, removeProduct } = useProductStore();
  const {id} = useParams();

  useEffect(() => {
    if (id) fetchOwnerProducts(id);
  }, [user]);

  const handleEdit = (product) => {
    // open edit modal or navigate to edit page
    console.log("Edit:", product);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await removeProduct(id);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">My Products({products?.length})</h2>

      {loading ? (
        <div className="flex justify-center items-center h-40">
          <Loader2 className="animate-spin text-gray-600" size={30} />
        </div>
      ) : products?.length === 0 ? (
        <p className="text-gray-500">No products yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products?.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default OwnerProducts;
