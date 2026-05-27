import { Plus } from 'lucide-react';
import { MenuItem } from '@/shared/data';
import { useCart } from '@/react-app/hooks/useCart';

interface MenuItemCardProps {
  item: MenuItem;
  restaurantName: string;
}

export default function MenuItemCard({ item, restaurantName }: MenuItemCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      restaurantId: item.restaurantId,
      restaurantName,
      image: item.image
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="flex">
        <div className="flex-1 p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                {item.isVeg && (
                  <span className="inline-flex items-center justify-center w-5 h-5 border-2 border-green-600 rounded">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                  </span>
                )}
                {!item.isVeg && (
                  <span className="inline-flex items-center justify-center w-5 h-5 border-2 border-red-600 rounded">
                    <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                {item.description}
              </p>
              <p className="text-lg font-bold text-orange-600">
                ${item.price.toFixed(2)}
              </p>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="mt-3 w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all shadow-md hover:shadow-lg font-semibold"
          >
            <Plus className="h-4 w-4" />
            <span>Add to Cart</span>
          </button>
        </div>

        <div className="w-32 h-32 flex-shrink-0 overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
      </div>
    </div>
  );
}
