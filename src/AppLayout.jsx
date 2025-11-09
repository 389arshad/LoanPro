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
// import LoanSeekerDashboard from './pages/dashboard/loanSeekerDashboard/LoanSeekerDashboard';
import OverView from './pages/dashboard/loanSeekerDashboard/OverView';
import CheckEligibility from './pages/dashboard/loanSeekerDashboard/CheckEligibility';
import Messages from './pages/dashboard/loanSeekerDashboard/Messages';
import UploadDocumentPage from './pages/dashboard/loanSeekerDashboard/UploadDocumentPage';
import Notification from './pages/dashboard/loanSeekerDashboard/Notification';
import LoanProviderDashboard from './pages/dashboard/loanProviderDashboard/LoanProviderDashboard';
import Dashboard from './pages/dashboard/loanProviderDashboard/Dashboard';
import EligibilityCheck from './pages/dashboard/loanProviderDashboard/EligibilityCheck';
import LoanCreate from './pages/dashboard/loanProviderDashboard/LoanCreate';
import Loans from './pages/dashboard/loanProviderDashboard/Loans';
import LoanProviderNotification from './pages/dashboard/loanProviderDashboard/LoanProviderNotification';
import AllNotification from './pages/dashboard/loanProviderDashboard/loanProviderNotificationPages/AllNotification';
import LoanRequestNotification from './pages/dashboard/loanProviderDashboard/loanProviderNotificationPages/LoanRequestNotification';
import MessageNotification from './pages/dashboard/loanProviderDashboard/loanProviderNotificationPages/MessageNotification';
import AggrementNotification from './pages/dashboard/loanProviderDashboard/loanProviderNotificationPages/AggrementNotification';
import LoanPostDetails from './pages/profilePage/LoanSeeker/LoanPostDetails';
import PageNotFountError from './pages/errorsPages/PageNotFountError';
import ContactPage from './pages/contactPage/ContactPage';
import PageToDisplayAfterUserSubmitContactEmailMessage from './pages/contactPage/PageToDisplayAfterUserSubmitContactEmailMessage';
import PageToDisplayAfterSuccessfulDocSubmitting from './pages/dashboard/loanSeekerDashboard/PageToDisplayAfterSuccessfulDocSubmitting';
import SuccessfulPaymentPage from './pages/SuccessfulPaymentPage/SuccessfulPaymentPage';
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
const LoanSeekerDashboard = lazy(
  () => import('./pages/dashboard/loanSeekerDashboard/LoanSeekerDashboard')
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
  {
    path: '/loanSearch/loanPostDetails',
    element: <LoanPostDetails />,
  },
  {
    path: '/loanSeekerDashBoard',
    element: <LoanSeekerDashboard />,
    children: [
      {
        index: true,
        element: <Navigate to={'/loanSeekerDashBoard/overView'} replace />,
      },
      { path: '/loanSeekerDashBoard/overView', element: <OverView /> },
      {
        path: '/loanSeekerDashBoard/checkEligibility',
        element: <CheckEligibility />,
      },
      { path: '/loanSeekerDashBoard/messages', element: <Messages /> },
      {
        path: '/loanSeekerDashBoard/uploadDocuments',
        element: <UploadDocumentPage />,
      },
      {
        path: '/loanSeekerDashBoard/notification',
        element: <Notification />,
      },
    ],
  },
  {
    path: '/afterSuccessfullFormSubmition',
    element: <PageToDisplayAfterSuccessfulDocSubmitting />,
  },
  {
    path: '/successfulPayment',
    element: <SuccessfulPaymentPage />,
  },
  {
    path: '/loanProviderDashboard',
    element: <LoanProviderDashboard />,
    children: [
      {
        index: true,
        element: <Navigate to={'/loanProviderDashboard/dashboard'} replace />,
      },
      {
        path: '/loanProviderDashboard/dashboard',
        element: <Dashboard />,
      },
      {
        path: '/loanProviderDashboard/checkEligibility',
        element: <EligibilityCheck />,
      },
      {
        path: '/loanProviderDashboard/createLoan',
        element: <LoanCreate />,
      },
      {
        path: '/loanProviderDashboard/loans',
        element: <Loans />,
      },
      {
        path: '/loanProviderDashboard/notification',
        element: <LoanProviderNotification />,
        children: [
          {
            index: true,
            element: (
              <Navigate
                to={'/loanProviderDashboard/notification/allNotification'}
                replace
              />
            ),
          },
          {
            path: '/loanProviderDashboard/notification/allNotification',
            element: <AllNotification />,
          },
          {
            path: '/loanProviderDashboard/notification/loanRequestNotification',
            element: <LoanRequestNotification />,
          },
          {
            path: '/loanProviderDashboard/notification/messageNotification',
            element: <MessageNotification />,
          },
          {
            path: '/loanProviderDashboard/notification/aggrementNotification',
            element: <AggrementNotification />,
          },
        ],
      },
    ],
  },
  {
    path: '/pageNotFound',
    element: <PageNotFountError />,
  },
  {
    path: '/contactUs',
    element: <ContactPage />,
  },
  {
    path: '/message',
    element: <PageToDisplayAfterUserSubmitContactEmailMessage />,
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
