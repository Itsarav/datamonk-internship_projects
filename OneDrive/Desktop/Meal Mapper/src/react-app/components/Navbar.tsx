import { Link, useLocation } from 'react-router';
import { ShoppingCart, Utensils, Package } from 'lucide-react';
import { useCart } from '@/react-app/hooks/useCart';

export default function Navbar() {
  const { getItemCount } = useCart();
  const location = useLocation();
  const itemCount = getItemCount();

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 shadow-lg backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-white/20 p-2 rounded-lg group-hover:bg-white/30 transition-all">
              <Utensils className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">
              Meal Mapper
            </span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all ${
                location.pathname === '/'
                  ? 'bg-white/20 text-white'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              <Utensils className="h-5 w-5" />
              <span className="font-medium">Restaurants</span>
            </Link>

            <Link
              to="/orders"
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all ${
                location.pathname === '/orders'
                  ? 'bg-white/20 text-white'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              <Package className="h-5 w-5" />
              <span className="font-medium">Orders</span>
            </Link>

            <Link
              to="/cart"
              className="relative flex items-center space-x-1 px-3 py-2 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-all"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="font-medium">Cart</span>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-400 text-orange-900 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
