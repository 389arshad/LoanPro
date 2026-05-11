import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from 'react-router-dom';
import HomePage from './pages/homePage/HomePage';
import BasicEdit from './pages/profilePage/LoanProvider/BasicEdit';
// import CompanyEdit from './pages/profilePage/LoanProvider/AddressEdit';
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
import PageNotFountError from './pages/errorsPages/ErrorPage';
import ContactPage from './pages/contactPage/ContactPage';
import PageToDisplayAfterUserSubmitContactEmailMessage from './pages/contactPage/PageToDisplayAfterUserSubmitContactEmailMessage';
import PageToDisplayAfterSuccessfulDocSubmitting from './pages/dashboard/loanSeekerDashboard/PageToDisplayAfterSuccessfulDocSubmitting';
import SuccessfulPaymentPage from './pages/SuccessfulPaymentPage/SuccessfulPaymentPage';
import AuthContext from './pages/authContext/AuthContext';
import ProtectedRouteForLoanSeeker from './pages/protectedRoute/ProtectedRouteForLoanSeeker';
import RouteLayout from './RouteLayout';
import ErrorPage from './pages/errorsPages/ErrorPage';
import { loanProviderRegistrationAction } from './pages/homePage/components/homeScreenComponents/actionFunctons/actionFunctionForLoanSeekerAndProvider';
import ProtectedRouteForLoanProvider from './pages/protectedRoute/ProtectedRouteForLoanProvider';
import {
  loadLoanSeekerProfileData,
  loanSeekerDetailsLoader,
} from './pages/profilePage/LoanSeeker/loaderFunctionForLoanSeeker';
import { updateLoanSeekerDetailsAction } from './pages/profilePage/LoanSeeker/loanSeekerProfileEditActionFun';
import {
  loanProviderDetailsLoader,
  loanProviderProfileDataLoader,
} from './pages/profilePage/LoanProvider/loadersFunctionsForLoanProvider';
import AddressEdit from './pages/profilePage/LoanProvider/AddressEdit';
import { updateLoanProviderDetailsAction } from './pages/profilePage/LoanProvider/actionFunctionForLoanProvider';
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
    element: <RouteLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
        action: loanProviderRegistrationAction,
      },
      {
        element: <ProtectedRouteForLoanProvider />,
        children: [
          {
            path: '/loanProviderProfile',
            element: <LoanProviderProfile />,
            loader: loanProviderProfileDataLoader,
          },
          {
            path: '/loanProviderProfile/edit',
            element: <LoanProviderProfileEdit />,
            loader: loanProviderDetailsLoader,
            action: updateLoanProviderDetailsAction,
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
                path: '/loanProviderProfile/edit/address',
                element: <AddressEdit />,
              },
              {
                path: '/loanProviderProfile/edit/loansHistory',
                element: <LoanHistory />,
              },
            ],
          },
          {
            path: '/loanProviderDashboard',
            element: <LoanProviderDashboard />,
            children: [
              {
                index: true,
                element: (
                  <Navigate to={'/loanProviderDashboard/dashboard'} replace />
                ),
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
                        to={
                          '/loanProviderDashboard/notification/allNotification'
                        }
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
        ],
      },
      {
        element: <ProtectedRouteForLoanSeeker />,
        children: [
          {
            path: '/loanSeekerProfile',
            element: <LoanSeekerProfile />,
            loader: loadLoanSeekerProfileData,
          },
          {
            path: '/loanSeekerProfile/edit',
            element: <LoanSeekerProfileEdit />,
            loader: loanSeekerDetailsLoader,
            action: updateLoanSeekerDetailsAction,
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
            path: '/loanSeekerDashBoard',
            element: <LoanSeekerDashboard />,
            children: [
              {
                index: true,
                element: (
                  <Navigate to={'/loanSeekerDashBoard/overView'} replace />
                ),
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
            path: '/loanSearch',
            element: <LoanSearchPage />,
          },
          {
            path: '/loanSearch/loanPostDetails',
            element: <LoanPostDetails />,
          },

          {
            path: '/afterSuccessfullFormSubmition',
            element: <PageToDisplayAfterSuccessfulDocSubmitting />,
          },
          {
            path: '/successfulPayment',
            element: <SuccessfulPaymentPage />,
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
    ],
  },
]);

function AppLayout() {
  // const [showProviderProfileEdit, setShowProviderProfileEdit] = useState(false);
  return (
    <Suspense fallback={<PageLoadingAnimation />}>
      <AuthContext>
        <RouterProvider router={router} />
      </AuthContext>
    </Suspense>
  );
}

export default AppLayout;
