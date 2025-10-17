import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from 'react-router-dom';
import HomePage from './pages/homePage/HomePage';
import BasicEdit from './pages/profilePage/LoanProvider/BasicEdit';
import CompanyEdit from './pages/profilePage/LoanProvider/CompanyEdit';
import LoanHistory from './pages/profilePage/LoanProvider/LoanHistory';
import { createContext, lazy, Suspense } from 'react';
import PageLoadingAnimation from './pages/commonComponent/PageLoadingAnimation';
// import LoanSeekerProfile from './pages/profilePage/LoanSeeker/LoanSeekerProfile';
// import LoanSeekerProfileEdit from './pages/profilePage/LoanSeeker/LoanSeekerProfileEdit';
import LoanSeekerBasciEdit from './pages/profilePage/LoanSeeker/LoanSeekerBasicEdit';
import LoanSeekerEmploymentAndIncome from './pages/profilePage/LoanSeeker/LoanSeekerEmploymentAndIncome';
import LoanSeekerResidentDetails from './pages/profilePage/LoanSeeker/LoanSeekerResidentDetails';
import LoanSeekerLoanHistory from './pages/profilePage/LoanSeeker/LoanSeekerLoanHistory';
const LoanSearchPage = lazy(
  () => import('./pages/profilePage/LoanSeeker/LoanSearchPage')
);
const LoanSeekerProfile = lazy(
  () => import('./pages/profilePage/LoanSeeker/LoanSeekerProfile')
);
const LoanSeekerProfileEdit = lazy(
  () => import('./pages/profilePage/LoanSeeker/LoanSeekerProfileEdit')
);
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
  {
    path: '/loanSeekerProfile',
    element: <LoanSeekerProfile />,
  },
  {
    path: '/loanSeekerProfile/edit',
    element: <LoanSeekerProfileEdit />,
    children: [
      {
        index: true,
        element: <Navigate to='./basic' />,
      },
      {
        path: '/loanSeekerProfile/edit/basic',
        element: <LoanSeekerBasciEdit />,
      },
      {
        path: '/loanSeekerProfile/edit/employmentIncome',
        element: <LoanSeekerEmploymentAndIncome />,
      },
      {
        path: '/loanSeekerProfile/edit/residentDetails',
        element: <LoanSeekerResidentDetails />,
      },
      {
        path: '/loanSeekerProfile/edit/loanHistory',
        element: <LoanSeekerLoanHistory />,
      },
    ],
  },
  {
    path: '/loanSearch',
    element: <LoanSearchPage />,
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
