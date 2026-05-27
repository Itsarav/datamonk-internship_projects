import { Link } from 'react-router';
import { Star, Clock } from 'lucide-react';
import { Restaurant } from '@/shared/data';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link
      to={`/restaurant/${restaurant.id}`}
      className="group block bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
          {restaurant.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3">{restaurant.cuisine}</p>
        <p className="text-sm text-gray-500 mb-4 line-clamp-2">
          {restaurant.description}
        </p>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-1 text-yellow-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="font-semibold text-gray-900">{restaurant.rating}</span>
          </div>

          <div className="flex items-center space-x-1 text-gray-600">
            <Clock className="h-4 w-4" />
            <span>{restaurant.deliveryTime}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
