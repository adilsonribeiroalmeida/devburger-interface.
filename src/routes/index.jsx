
import { createBrowserRouter, Outlet } from "react-router-dom";

import { Login } from "../containers/Login";
import { Register } from "../containers/Register";
import { Home } from "../containers/Home";
import { Menu } from "../containers/Menu";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Cart } from "../containers/Cart";

function MainLayout() {
     return (
          <>
               <Header />
               <Outlet />
               <Footer />
          </>
     );
}

export const router = createBrowserRouter([
     {
          path: "/",
          element: <Login />,
     },
     {
          path: "/login",
          element: <Login />,
     },
     {
          path: "/register",
          element: <Register />,
     },
     {
          path: "/carrinho",
          element: <Cart />,
     },
     {
          element: <MainLayout />,
          children: [
               {
                    path: "/home",
                    element: <Home />,
               },
               {
                    path: "/menu",
                    element: <Menu />,
               },
          ],
     },
]);