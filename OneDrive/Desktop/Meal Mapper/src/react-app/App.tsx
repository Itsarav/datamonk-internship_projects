import { BrowserRouter as Router, Routes, Route } from "react-router";
import HomePage from "@/react-app/pages/Home";
import RestaurantPage from "@/react-app/pages/Restaurant";
import CartPage from "@/react-app/pages/Cart";
import OrdersPage from "@/react-app/pages/Orders";
import OrderSuccessPage from "@/react-app/pages/OrderSuccess";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/restaurant/:id" element={<RestaurantPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/order-success" element={<OrderSuccessPage />} />
      </Routes>
    </Router>
  );
}
