import { createBrowserRouter, Outlet } from 'react-router-dom';

import { Cart, Home, Login, Menu, Register } from '../containers';
import { Header, Footer } from '../components';

function MainLayout () {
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
    path: '/',
    element: <Login />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/carrinho',
    element: <Cart />,
  },
  {
    element: <MainLayout />,
    children: [
      {
        path: '/home',
        element: <Home />,
      },
      {
        path: '/menu',
        element: <Menu />,
      },
    ],
  },
]);
