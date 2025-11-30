// ClientOrder.jsx
import React, { useEffect, useMemo, useState, useCallback } from "react";
import { useOrderStore } from "../store/orderStore";
import { Package, Calendar, DollarSign, XCircle, Plus, Minus } from "lucide-react";
import { useNavigate } from "react-router-dom";

/**
 * Notes about grouping:
 * - We group by `${product._id}_${status}` so orders of the same product but different statuses
 *   don't get mixed (important because only 'in-progress' items are eligible for checkout).
 */

const getStatusClasses = (status) => {
  switch (status) {
    case "pending":
      return "bg-yellow-100 text-yellow-700 border border-yellow-300";
    case "in-progress":
      return "bg-blue-100 text-blue-700 border border-blue-300";
    case "delivered":
      return "bg-green-100 text-green-700 border border-green-300";
    case "cancelled":
      return "bg-red-100 text-red-700 border border-red-300";
    default:
      return "bg-gray-100 text-gray-700 border border-gray-300";
  }
};

const OrderItemRowDesktop = ({ item, onIncrement, onDecrementOrRemove, onClickCancelled }) => {
  const { product, status, quantity, originalQuantity, unitPrice } = item;

  return (
    <div className="hidden lg:grid grid-cols-7 items-center py-4 border-b border-gray-200 text-sm">
      {/* Image */}
      <div className="col-span-1 flex items-center">
        <img
          src={product?.image || "/placeholder.jpg"}
          alt={product?.name || "Item"}
          className="w-16 h-16 object-cover rounded-md mr-4"
        />
      </div>

      {/* Title */}
      <div className="col-span-2 font-medium text-gray-900 pr-4">
        <p className="text-base truncate">{product?.name || "Order Details"}</p>
        <p className="text-xs text-gray-500">Product ID: {String(product?._id || "").substring(0, 8)}...</p>
      </div>

      {/* Status */}
      <div className="col-span-1 pr-4">
        <button
          onClick={() => status === "cancelled" && onClickCancelled(item)}
          className={`text-xs font-semibold rounded-full px-2 py-1 ${getStatusClasses(status)} w-fit`}
        >
          {status.toUpperCase()}
        </button>
      </div>

      {/* Unit Price */}
      <div className="col-span-1 text-gray-700 text-center">Br {Number(unitPrice || 0).toFixed(2)}</div>

      {/* Quantity control */}
      <div className="col-span-1 flex justify-center">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onDecrementOrRemove(item)}
            className={`p-1 rounded-full transition ${quantity <= 1 ? "text-red-600 hover:bg-red-100" : "text-gray-600 hover:bg-gray-100"}`}
            title={quantity <= 1 ? "Remove Order" : "Decrease Quantity"}
            aria-label="decrease"
          >
            {quantity <= 1 ? <XCircle size={18} /> : <Minus size={18} />}
          </button>
          <span className="font-semibold w-6 text-center">{quantity}</span>
          <button
            onClick={() => onIncrement(item)}
            className="p-1 rounded-full text-green-600 hover:bg-green-100 transition"
            title="Increase Quantity"
            aria-label="increase"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      {/* Total */}
      <div className="col-span-1 font-semibold text-gray-900 text-right">
        Br {(unitPrice * quantity).toFixed(2)}
      </div>
    </div>
  );
};

const OrderItemCardMobile = ({ item, onIncrement, onDecrementOrRemove, onClickCancelled }) => {
  const { product, status, quantity, originalQuantity, unitPrice } = item;

  return (
    <div className="lg:hidden bg-white p-3 rounded-lg shadow-sm border border-gray-100 mb-3">
      <div className="flex items-start gap-3">
        <img src={product?.image || "/placeholder.jpg"} alt={product?.name || "Item"} className="w-14 h-14 rounded-md object-cover" />
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <div className="text-sm font-semibold">{product?.name || "Order"}</div>
              <div className="text-xs text-gray-500">Product ID: {String(product?._id || "").substring(0, 8)}...</div>
            </div>
            <div>
              <button
                onClick={() => status === "cancelled" && onClickCancelled(item)}
                className={`text-xs font-semibold rounded-full px-2 py-1 ${getStatusClasses(status)} w-fit`}
              >
                {status.toUpperCase()}
              </button>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <div className="text-sm font-semibold">Br {Number(unitPrice || 0).toFixed(2)}</div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onDecrementOrRemove(item)}
                className={`p-1 rounded-full transition ${quantity <= 1 ? "text-red-600 hover:bg-red-100" : "text-gray-600 hover:bg-gray-100"}`}
                title={quantity <= 1 ? "Remove Order" : "Decrease Quantity"}
              >
                {quantity <= 1 ? <XCircle size={18} /> : <Minus size={18} />}
              </button>
              <div className="font-semibold w-8 text-center">{quantity}</div>
              <button onClick={() => onIncrement(item)} className="p-1 rounded-full hover:bg-gray-100 transition text-green-600">
                <Plus size={18} />
              </button>
            </div>
          </div>

          <div className="mt-2 text-right font-semibold">Br {(unitPrice * quantity).toFixed(2)}</div>

          {/* Extra small details */}
          <div className="mt-2 text-xs text-gray-500 space-y-1">
            {item.pickupLocation && <div>Pickup: {item.pickupLocation}</div>}
            {item.estimatedCompletionTime && (
              <div>Ready by: {new Date(item.estimatedCompletionTime).toLocaleString()}</div>
            )}
            <div className="text-xs text-gray-400">Stock: {originalQuantity}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ClientOrder = () => {
  const { orders = [], loading, error, fetchCustomerOrders, cancelOrder } = useOrderStore();
  const navigate = useNavigate();

  // mergedItems: aggregated by product._id + status
  const [mergedItems, setMergedItems] = useState([]);

  // We'll track client-side modified quantities here (to separate original order.quantity (stock) from customer's chosen qty)
  // Each merged item: { key, product, status, unitPrice, quantity, originalQuantity, pickupLocation, estimatedCompletionTime }
  const buildMerged = useCallback((ordersList = []) => {
    const map = new Map();

    ordersList.forEach((order) => {
      const product = order.product || {};
      const status = (order.status || "pending").toLowerCase();
      const key = `${product._id || order._id}_${status}`; // fallback to order._id if product unknown

      const unitPrice = (product.price != null ? Number(product.price) : (order.totalPrice && order.quantity ? order.totalPrice / order.quantity : 0));
      const quantity = Number(order.quantity || 0);
      const totalPrice = Number(order.totalPrice || unitPrice * quantity);

      if (!map.has(key)) {
        map.set(key, {
          key,
          sourceOrderIds: [order._id],
          product,
          status,
          unitPrice,
          quantity,
          originalQuantity: quantity, // original combined quantity
          totalPrice,
          pickupLocation: order.pickupLocation || "",
          estimatedCompletionTime: order.estimatedCompletionTime || null,
        });
      } else {
        // aggregate
        const existing = map.get(key);
        existing.sourceOrderIds.push(order._id);
        existing.quantity += quantity;
        existing.originalQuantity += quantity;
        existing.totalPrice = existing.unitPrice * existing.quantity;
      }
    });

    return Array.from(map.values());
  }, []);

  // Initialize merged items from store orders
  useEffect(() => {
    setMergedItems(buildMerged(orders));
  }, [orders, buildMerged]);

  // Helpers to compute totals using only in-progress items (as required)
  const inProgressItems = useMemo(() => mergedItems.filter((it) => it.status === "in-progress"), [mergedItems]);

  const allSubtotal = inProgressItems.reduce((acc, it) => acc + (it.unitPrice * it.quantity), 0);
  const allDeliveryFee = 0; // placeholder; replace with real delivery fee if available per order
  const SERVICE_FEE_RATE = 0.05;
  const serviceFee = allSubtotal * SERVICE_FEE_RATE;
  const allFinalTotal = allSubtotal + allDeliveryFee + serviceFee;

  // UI handlers — update local mergedItems (simulate cart behavior). Replace with API calls as needed.
  const handleIncrement = (item) => {
    setMergedItems((prev) =>
      prev.map((it) =>
        it.key === item.key
          ? {
              ...it,
              quantity: it.quantity + 1,
              totalPrice: (it.unitPrice * (it.quantity + 1)),
            }
          : it
      )
    );
  };

  const handleDecrementOrRemove = (item) => {
    if (item.quantity <= 1) {
      // Remove from UI (simulating cancellation)
      setMergedItems((prev) => prev.filter((it) => it.key !== item.key));
      // Optionally call cancelOrder for each sourceOrderIds in future:
      // item.sourceOrderIds.forEach(id => cancelOrder(id))
    } else {
      setMergedItems((prev) =>
        prev.map((it) =>
          it.key === item.key
            ? {
                ...it,
                quantity: it.quantity - 1,
                totalPrice: (it.unitPrice * (it.quantity - 1)),
              }
            : it
        )
      );
    }
  };

  const handleClickCancelled = (item) => {
    // Simple informational behaviour per spec
    alert("This order request has been rejected (status: cancelled).");
  };

  const handleCancelOrder = async (orderId) => {
    // If you want to use backend cancel - you have cancelOrder from store.
    // For now we just refresh list after calling cancelOrder (store function.)
    if (!orderId) return;
    if (window.confirm("Are you sure you want to cancel this order?")) {
      try {
        await cancelOrder(orderId);
        fetchCustomerOrders();
      } catch (err) {
        console.error("Failed to cancel order:", err);
        alert("Failed to cancel order. Please try again.");
      }
    }
  };

  const handleCheckout = () => {
    // navigate to /payment with maybe state or query in future
    navigate("/payment");
  };

  useEffect(() => {
    // fetch on mount
    if (fetchCustomerOrders) fetchCustomerOrders();
  }, [fetchCustomerOrders]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <header className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Your Order History</h1>
        <p className="text-gray-500 mt-1">Review and manage your past purchases.</p>
      </header>

      <div className="max-w-6xl mx-auto">
        {loading && <p className="text-blue-600 font-medium">Loading orders...</p>}
        {error && <p className="text-red-600 font-medium">Error: {error}</p>}

        {mergedItems.length === 0 && !loading && !error && (
          <div className="p-10 bg-white rounded-xl shadow-lg border-2 border-dashed border-gray-300">
            <Package size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-xl font-semibold text-gray-600">No orders found.</p>
          </div>
        )}

        {mergedItems.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* LEFT: Orders table (desktop) / cards (mobile) */}
            <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              {/* Desktop header */}
              <div className="hidden lg:grid grid-cols-7 py-2 border-b-2 border-gray-300 font-semibold text-gray-600 uppercase text-xs sm:text-sm">
                <div className="col-span-1">Items</div>
                <div className="col-span-2">Title</div>
                <div className="col-span-1">Status</div>
                <div className="col-span-1 text-center">Price/Unit</div>
                <div className="col-span-1 text-center">Qty</div>
                <div className="col-span-1 text-right">Total</div>
              </div>

              {/* Items list */}
              <div className="mt-2">
                {mergedItems.map((item) => (
                  <React.Fragment key={item.key}>
                    <OrderItemRowDesktop
                      item={item}
                      onIncrement={handleIncrement}
                      onDecrementOrRemove={handleDecrementOrRemove}
                      onClickCancelled={handleClickCancelled}
                    />
                    <OrderItemCardMobile
                      item={item}
                      onIncrement={handleIncrement}
                      onDecrementOrRemove={handleDecrementOrRemove}
                      onClickCancelled={handleClickCancelled}
                    />
                  </React.Fragment>
                ))}
              </div>

              {/* Info / note */}
              <div className="mt-4 p-3 bg-blue-50 text-blue-800 text-sm rounded-lg flex items-center">
                <Calendar size={18} className="mr-2" />
                <p>
                  Items shown are aggregated by product and status for clarity. Use the controls to adjust your desired quantities. These changes are currently local to the UI and will be synced to the backend when cart APIs are used.
                </p>
              </div>
            </div>

            {/* RIGHT: Summary */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-3">Transaction Summary</h2>

                <div className="space-y-3 text-gray-700">
                  <div className="flex justify-between">
                    <span>Total Item Subtotal:</span>
                    <span className="font-medium text-gray-900">Br {allSubtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Total Delivery Fee:</span>
                    <span className="font-medium text-gray-900">Br {allDeliveryFee.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-red-600 font-semibold border-b border-dashed pb-3">
                    <span className="flex items-center">
                      <DollarSign size={16} className="mr-2 text-red-500" />
                      Platform Service Fee (5%):
                    </span>
                    <span>Br {serviceFee.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between pt-4 border-t border-gray-200">
                    <span className="text-lg font-bold">Grand Total:</span>
                    <span className="text-lg font-bold text-orange-600">Br {allFinalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Promo & Checkout actions: visible only if there is at least one in-progress item */}
              {inProgressItems.length > 0 ? (
                <>
                  <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                    <p className="text-sm font-medium text-gray-700 mb-3">Apply Promo Code</p>
                    <div className="flex">
                      <input
                        type="text"
                        placeholder="Enter promo code"
                        className="flex-1 p-3 border border-gray-300 rounded-l-lg focus:ring-orange-500 focus:border-orange-500"
                      />
                      <button className="bg-gray-900 text-white font-medium px-4 rounded-r-lg hover:bg-gray-700 transition">Apply</button>
                    </div>
                    <div className="mt-2 text-xs text-gray-500">Promo codes will be applied to in-progress items only.</div>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full py-3 bg-orange-600 text-white font-semibold text-lg rounded-lg shadow-md hover:bg-orange-700 transition"
                  >
                    PROCEED TO CHECKOUT
                  </button>
                </>
              ) : (
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center text-gray-500">
                  <p className="font-medium">No in-progress items available for checkout.</p>
                  <p className="text-sm mt-2">Only orders with <span className="font-semibold">in-progress</span> status can be checked out.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientOrder;