import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import HomePage from './pages/homePage/homePage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
]);

function AppLayout() {
  return <RouterProvider router={router} />;
}

export default AppLayout;
