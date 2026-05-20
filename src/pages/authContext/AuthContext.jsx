import { useEffect, useReducer } from 'react';
import { AuthenticationContext } from './getUseContext';
const LOGIN = 'PERFORM_lOGIN';
const LOGUT = 'PERFORM_LOGUT';

const initialState = (() => {
  try {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated) {
      const jwt = localStorage.getItem('jwt');
      const firstName = localStorage.getItem('firstName');
      const lastName = localStorage.getItem('lastName');
      const authority = localStorage.getItem('authority');
      return {
        jwt: jwt,
        firstName: firstName,
        lastName: lastName,
        isAuthenticated: isAuthenticated,
        authority: authority,
      };
    } else {
      return {
        jwt: null,
        firstName: null,
        lastName: null,
        isAuthenticated: false,
        authority: null,
      };
    }
  } catch (error) {
    console.log('unable to load data from local storage', error);
  }
})();

function reducerFun(initialState, action) {
  switch (action.type) {
    case LOGIN:
      return {
        ...initialState,
        jwt: action.payload.jwt,
        firstName: action.payload.firstName,
        lastName: action.payload.lastName,
        isAuthenticated: true,
        authority: action.payload.authority,
      };
    case LOGUT:
      return {
        ...initialState,
        jwt: null,
        firstName: null,
        lastName: null,
        isAuthenticated: false,
        authority: null,
      };
    default:
      return initialState;
  }
}

export default function AuthContext({ children }) {
  const [state, dispatcher] = useReducer(reducerFun, initialState);

  useEffect(() => {
    if (state.isAuthenticated) {
      localStorage.setItem('jwt', state.jwt);
      localStorage.setItem('firstName', state.firstName);
      localStorage.setItem('lastName', state.lastName);
      localStorage.setItem('isAuthenticated', state.isAuthenticated);
      localStorage.setItem('authority', state.authority);
    } else {
      localStorage.removeItem('jwt');
      localStorage.removeItem('firstName');
      localStorage.removeItem('lastName');
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('authority');
    }

    // console.log(state.isAuthenticated, state.authority);
  }, [state]);

  const loginAction = function (data) {
    dispatcher({ type: LOGIN, payload: data });
  };

  const logutAction = function () {
    // document.cookie = 'auth=true; Max-Age=0';
    document.cookie = 'auth=; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    dispatcher({ type: LOGUT });
  };

  return (
    <AuthenticationContext.Provider
      value={{
        jwt: state.jwt,
        firstName: state.firstName,
        lastName: state.lastName,
        isAuthenticated: state.isAuthenticated,
        login: loginAction,
        logut: logutAction,
        authority: state.authority,
      }}
    >
      {children}
    </AuthenticationContext.Provider>
  );
}
