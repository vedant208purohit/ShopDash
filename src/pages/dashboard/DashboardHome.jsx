import { useEffect, useState } from 'react';
import useAuth from '../../hooks/useAuth';
import useCart from '../../hooks/useCart';
import Loader from '../../components/Loader';

export default function DashboardHome() {
  const { user, sessionRemainingTime } = useAuth();
  const { cartCount, getCartTotal } = useCart();
  const [productCount, setProductCount] = useState(null);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => setProductCount(data.length))
      .catch(() => setProductCount(0));
  }, []);

  const formatTime = (ms) => {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const stats = [
    {
      label: 'Products Available',
      value: productCount === null ? '…' : productCount,
      icon: '📦',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Cart Items',
      value: cartCount,
      icon: '🛒',
      color: 'bg-green-50 text-green-600',
    },
    {
      label: 'Cart Total',
      value: `₹${getCartTotal().toFixed(2)}`,
      icon: '💰',
      color: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'Session Remaining',
      value: formatTime(sessionRemainingTime),
      icon: '⏱',
      color:
        sessionRemainingTime < 60000
          ? 'bg-red-50 text-red-600'
          : 'bg-indigo-50 text-indigo-600',
    },
  ];

  if (productCount === null) return <Loader />;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-800">
        Welcome back, {user?.name} 👋
      </h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${stat.color}`}
            >
              {stat.icon}
            </div>
            <div>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-xl font-bold text-gray-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
