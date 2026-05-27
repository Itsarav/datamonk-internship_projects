export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  image: string;
  description: string;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVeg: boolean;
}

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Golden Dragon",
    cuisine: "Chinese",
    rating: 4.5,
    deliveryTime: "25-35 min",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&h=600&fit=crop",
    description: "Authentic Chinese cuisine with modern twists"
  },
  {
    id: "2",
    name: "Pizza Paradise",
    cuisine: "Italian",
    rating: 4.7,
    deliveryTime: "20-30 min",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=600&fit=crop",
    description: "Handcrafted pizzas with fresh ingredients"
  },
  {
    id: "3",
    name: "Spice Route",
    cuisine: "Indian",
    rating: 4.6,
    deliveryTime: "30-40 min",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop",
    description: "Traditional Indian flavors in every bite"
  },
  {
    id: "4",
    name: "Burger House",
    cuisine: "American",
    rating: 4.4,
    deliveryTime: "15-25 min",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop",
    description: "Juicy burgers and crispy fries"
  },
  {
    id: "5",
    name: "Sushi Express",
    cuisine: "Japanese",
    rating: 4.8,
    deliveryTime: "35-45 min",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop",
    description: "Fresh sushi and authentic Japanese dishes"
  },
  {
    id: "6",
    name: "Taco Fiesta",
    cuisine: "Mexican",
    rating: 4.3,
    deliveryTime: "20-30 min",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&h=600&fit=crop",
    description: "Vibrant Mexican street food"
  }
];

export const menuItems: MenuItem[] = [
  // Golden Dragon (Chinese)
  {
    id: "m1",
    restaurantId: "1",
    name: "Kung Pao Chicken",
    description: "Spicy stir-fried chicken with peanuts and vegetables",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop",
    category: "Main Course",
    isVeg: false
  },
  {
    id: "m2",
    restaurantId: "1",
    name: "Vegetable Spring Rolls",
    description: "Crispy rolls filled with fresh vegetables",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=400&h=300&fit=crop",
    category: "Appetizer",
    isVeg: true
  },
  {
    id: "m3",
    restaurantId: "1",
    name: "Sweet & Sour Pork",
    description: "Crispy pork with tangy sweet and sour sauce",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=400&h=300&fit=crop",
    category: "Main Course",
    isVeg: false
  },
  // Pizza Paradise (Italian)
  {
    id: "m4",
    restaurantId: "2",
    name: "Margherita Pizza",
    description: "Classic pizza with tomato, mozzarella, and basil",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    category: "Pizza",
    isVeg: true
  },
  {
    id: "m5",
    restaurantId: "2",
    name: "Pepperoni Pizza",
    description: "Loaded with pepperoni and extra cheese",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop",
    category: "Pizza",
    isVeg: false
  },
  {
    id: "m6",
    restaurantId: "2",
    name: "Garlic Breadsticks",
    description: "Warm breadsticks with garlic butter",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1619970643365-acd1024d2fb9?w=400&h=300&fit=crop",
    category: "Side",
    isVeg: true
  },
  // Spice Route (Indian)
  {
    id: "m7",
    restaurantId: "3",
    name: "Butter Chicken",
    description: "Creamy tomato-based curry with tender chicken",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop",
    category: "Main Course",
    isVeg: false
  },
  {
    id: "m8",
    restaurantId: "3",
    name: "Paneer Tikka",
    description: "Grilled cottage cheese with Indian spices",
    price: 10.99,
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&h=300&fit=crop",
    category: "Appetizer",
    isVeg: true
  },
  {
    id: "m9",
    restaurantId: "3",
    name: "Biryani",
    description: "Fragrant rice with aromatic spices and meat",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop",
    category: "Main Course",
    isVeg: false
  },
  // Burger House (American)
  {
    id: "m10",
    restaurantId: "4",
    name: "Classic Cheeseburger",
    description: "Beef patty with cheese, lettuce, and tomato",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    category: "Burger",
    isVeg: false
  },
  {
    id: "m11",
    restaurantId: "4",
    name: "Crispy Fries",
    description: "Golden french fries with seasoning",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop",
    category: "Side",
    isVeg: true
  },
  {
    id: "m12",
    restaurantId: "4",
    name: "Chicken Wings",
    description: "Spicy buffalo wings with ranch dip",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&h=300&fit=crop",
    category: "Appetizer",
    isVeg: false
  },
  // Sushi Express (Japanese)
  {
    id: "m13",
    restaurantId: "5",
    name: "California Roll",
    description: "Crab, avocado, and cucumber roll",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
    category: "Sushi",
    isVeg: false
  },
  {
    id: "m14",
    restaurantId: "5",
    name: "Vegetable Tempura",
    description: "Crispy battered vegetables",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1629684630755-ffe0bbf8a256?w=400&h=300&fit=crop",
    category: "Appetizer",
    isVeg: true
  },
  {
    id: "m15",
    restaurantId: "5",
    name: "Salmon Sashimi",
    description: "Fresh sliced salmon",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
    category: "Sushi",
    isVeg: false
  },
  // Taco Fiesta (Mexican)
  {
    id: "m16",
    restaurantId: "6",
    name: "Beef Tacos",
    description: "Three tacos with seasoned beef and toppings",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop",
    category: "Main Course",
    isVeg: false
  },
  {
    id: "m17",
    restaurantId: "6",
    name: "Guacamole & Chips",
    description: "Fresh guacamole with crispy tortilla chips",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=400&h=300&fit=crop",
    category: "Appetizer",
    isVeg: true
  },
  {
    id: "m18",
    restaurantId: "6",
    name: "Chicken Burrito",
    description: "Large burrito with grilled chicken and rice",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop",
    category: "Main Course",
    isVeg: false
  }
];
