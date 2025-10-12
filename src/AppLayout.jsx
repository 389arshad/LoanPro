import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from 'react-router-dom';
import HomePage from './pages/homePage/HomePage';
import BasicEdit from './pages/profilePage/LoanProvider/BasicEdit';
import CompanyEdit from './pages/profilePage/LoanProvider/CompanyEdit';
import LoanHistory from './pages/profilePage/LoanProvider/LoanHistory';
import { createContext, lazy, Suspense, useState } from 'react';
import PageLoadingAnimation from './pages/commonComponent/PageLoadingAnimation';
const LoanProviderProfileEdit = lazy(
  () => import('./pages/profilePage/LoanProvider/LoanProviderProfileEdit')
);
const LoanProviderProfile = lazy(
  () => import('./pages/profilePage/LoanProvider/LoanProviderProfile')
);
// import LoanProviderProfile from './pages/profilePage/LoanProvider/LoanProviderProfile';
// import LoanProviderProfileEdit from './pages/profilePage/LoanProvider/LoanProviderProfileEdit';

const ProviderContext = createContext();

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/loanProviderProfile',
    element: <LoanProviderProfile />,
  },
  {
    path: '/loanProviderProfile/edit',
    element: <LoanProviderProfileEdit />,
    children: [
      {
        index: true,
        element: <Navigate to='./basic' />,
      },
      {
        path: '/loanProviderProfile/edit/basic',
        element: <BasicEdit />,
      },
      {
        path: '/loanProviderProfile/edit/company',
        element: <CompanyEdit />,
      },
      {
        path: '/loanProviderProfile/edit/loansHistory',
        element: <LoanHistory />,
      },
    ],
  },
]);

function AppLayout() {
  // const [showProviderProfileEdit, setShowProviderProfileEdit] = useState(false);
  return (
    <Suspense fallback={<PageLoadingAnimation />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}

export default AppLayout;
