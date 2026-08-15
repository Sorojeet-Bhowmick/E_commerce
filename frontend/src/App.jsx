import { createBrowserRouter, RouterProvider, Outlet } from "react-router";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProductDetail from "./pages/ProductDetail";
import AddProduct from "./admin/AddProduct";
import ProductList from "./admin/ProductList";
import EditProduct from "./admin/EditProduct";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
import CheckoutAddress from "./pages/CheckoutAddress";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/orderSuccess";

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      {/* <Footer /> */}
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
      {
        path: "/product/:id",
        element: <ProductDetail />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },

      {
        path: "/admin/products",
        element: <ProductList />,
      },
      {
        path: "/admin/products/add",
        element: <AddProduct />,
      },
      {
        path: "/admin/products/edit/:id",
        element: <EditProduct />,
      },
      {
        path: "/checkout-address",
        element: <CheckoutAddress />,
      },
      {
        path: "/checkout",
        element: <Checkout />,
      },
      {
        path: "/order-success/:id",
        element: <OrderSuccess />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
