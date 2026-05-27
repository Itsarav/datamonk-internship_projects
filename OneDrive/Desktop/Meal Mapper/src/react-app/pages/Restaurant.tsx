import { useParams, Link } from 'react-router';
import { restaurants, menuItems } from '@/shared/data';
import MenuItemCard from '@/react-app/components/MenuItemCard';
import Navbar from '@/react-app/components/Navbar';
import { ArrowLeft, Star, Clock, MapPin } from 'lucide-react';

export default function Restaurant() {
  const { id } = useParams();
  const restaurant = restaurants.find(r => r.id === id);
  const items = menuItems.filter(item => item.restaurantId === id);

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Restaurant not found</h2>
            <Link to="/" className="text-orange-600 hover:underline">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const categories = [...new Set(items.map(item => item.category))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      <Navbar />

      {/* Restaurant Header */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <Link
              to="/"
              className="inline-flex items-center space-x-2 text-white/90 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to restaurants</span>
            </Link>

            <h1 className="text-4xl font-bold text-white mb-2">{restaurant.name}</h1>
            <p className="text-white/90 text-lg mb-4">{restaurant.description}</p>

            <div className="flex items-center space-x-6 text-white">
              <div className="flex items-center space-x-1">
                <Star className="h-5 w-5 fill-current text-yellow-400" />
                <span className="font-semibold">{restaurant.rating}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-5 w-5" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="h-5 w-5" />
                <span>{restaurant.cuisine} Cuisine</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {categories.map(category => (
          <div key={category} className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-orange-500">
              {category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {items
                .filter(item => item.category === category)
                .map(item => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    restaurantName={restaurant.name}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
