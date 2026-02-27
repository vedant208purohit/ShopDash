import useCart from '../hooks/useCart';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product);
    toast.success(`${product.title.slice(0, 30)} added to cart`);
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="flex h-52 items-center justify-center bg-gray-50 p-4">
        <img
          src={product.image || product.thumbnail}
          alt={product.title}
          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-1 line-clamp-2 text-sm font-medium text-gray-800">
          {product.title}
        </h3>
        <p className="mb-3 text-lg font-bold text-indigo-600">
          ₹{product.price.toFixed(2)}
        </p>

        <button
          onClick={handleAdd}
          className="mt-auto w-full cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 active:scale-[0.97]"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
