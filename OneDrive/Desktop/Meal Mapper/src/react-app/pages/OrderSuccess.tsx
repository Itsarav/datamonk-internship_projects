import { Link } from 'react-router';
import { CheckCircle, Home, Package } from 'lucide-react';
import Navbar from '@/react-app/components/Navbar';

export default function OrderSuccess() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      <Navbar />

      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="mb-6 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 bg-green-100 rounded-full animate-ping opacity-75"></div>
            </div>
            <CheckCircle className="h-32 w-32 text-green-500 mx-auto relative z-10" />
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">Order Placed Successfully!</h1>
          <p className="text-lg text-gray-600 mb-8">
            Thank you for your order. We've received it and are preparing your delicious meal!
          </p>

          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600">Estimated Delivery</span>
              <span className="font-bold text-gray-900">30-40 minutes</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full w-1/4 animate-pulse"></div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/orders"
              className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all shadow-lg font-semibold"
            >
              <Package className="h-5 w-5" />
              <span>Track Order</span>
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center space-x-2 bg-white text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-50 transition-all shadow-lg font-semibold border-2 border-gray-200"
            >
              <Home className="h-5 w-5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
