import "./App.css";
import {
  Navigate,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Registeration from "./pages/Registeration";
import {AuthProvider} from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import {CartProvider} from "./context/CartContext";
import { OrderContextProvider } from "./context/OrderContext";

function App() {
  //creating routes for multiple pages in SPA
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: "/home", element: <Home /> },
        {
          path: "/cart",
          element: (
            //this is a protected page only authenticated user can go on this page
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          ),
        },
        {
          path: "/order",
          element: (
            // this is a protected page only authenticated user can go on this page
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          ),
        },
        { path: "/signup", element: <Registeration /> },
        { path: "/signin", element: <Login /> },
      ],
    },
    { path: "*", element: <Navigate to="/" /> },
  ]);

  return (
    <AuthProvider>
      <CartProvider>
        <OrderContextProvider>
        <ToastContainer
          toastClassName="neon-toast"
          position="top-center"
          autoClose={3000}
        />
        <RouterProvider router={router} />
        </OrderContextProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
