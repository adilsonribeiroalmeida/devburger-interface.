
import { createBrowserRouter, Outlet } from "react-router-dom";

import { Login } from "../containers/Login";
import { Register } from "../containers/Register";
import { Home } from "../containers/Home";
import { Menu } from "../containers/Menu";
import { Header } from "../components/Header";

function MainLayout() {
     return (
          <>
               <Header />
               <Outlet />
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