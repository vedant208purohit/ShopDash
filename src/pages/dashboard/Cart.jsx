import useCart from '../../hooks/useCart';
import EmptyState from '../../components/EmptyState';
import toast from 'react-hot-toast';

export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
    clearCart,
    getCartTotal,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <EmptyState
        icon="🛒"
        title="Your cart is empty"
        message="Browse products and add items to your cart."
      />
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Shopping Cart</h1>
        <button
          onClick={() => {
            clearCart();
            toast.success('Cart cleared');
          }}
          className="cursor-pointer rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
        >
          Clear Cart
        </button>
      </div>

      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
          >
            {/* Image */}
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg bg-gray-50 p-2">
              <img
                src={item.image}
                alt={item.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {/* Info */}
            <div className="flex-1">
              <h3 className="text-sm font-medium text-gray-800">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                ₹{item.price.toFixed(2)} × {item.quantity}
              </p>
              <p className="mt-0.5 font-semibold text-indigo-600">
                Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
              </p>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => decreaseQty(item.id)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-gray-300 text-gray-600 transition hover:bg-gray-100"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-semibold">
                {item.quantity}
              </span>
              <button
                onClick={() => increaseQty(item.id)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-gray-300 text-gray-600 transition hover:bg-gray-100"
              >
                +
              </button>
              <button
                onClick={() => {
                  removeFromCart(item.id);
                  toast.success('Removed from cart');
                }}
                className="ml-2 cursor-pointer rounded-lg bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-100"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="mt-6 flex items-center justify-end rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="text-right">
          <p className="text-sm text-gray-500">Total</p>
          <p className="text-2xl font-bold text-indigo-600">
            ₹{getCartTotal().toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
