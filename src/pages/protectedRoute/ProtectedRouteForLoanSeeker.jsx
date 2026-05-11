import { Navigate, Outlet } from 'react-router-dom';
import { AuthenticationContext } from '../authContext/getUseContext';
import { useContext, useEffect } from 'react';

function ProtectedRouteForLoanSeeker() {
  const { isAuthenticated, authority, logut } = useContext(
    AuthenticationContext
  );

  useEffect(() => {
    if (!localStorage.getItem('isAuthenticated')) logut();
  }, []);

  if (isAuthenticated && authority == 'loanSeeker') {
    return <Outlet />;
  } else return <Navigate to={'/'} />;
}

export default ProtectedRouteForLoanSeeker;
