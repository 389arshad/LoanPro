import { Navigate, Outlet } from 'react-router-dom';
import { AuthenticationContext } from '../authContext/getUseContext';
import { useContext, useEffect } from 'react';

function ProtectedRouteForLoanProvider() {
  const { isAuthenticated, authority, logut } = useContext(
    AuthenticationContext
  );

  useEffect(() => {
    if (!localStorage.getItem('isAuthenticated')) logut();
  }, []);

  if (isAuthenticated && authority == 'loanProvider') {
    return <Outlet />;
  } else return <Navigate to={'/'} />;
}

export default ProtectedRouteForLoanProvider;
