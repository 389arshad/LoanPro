import { redirect } from 'react-router-dom';
import api from '../../util/api';
import { AuthenticationContext } from '../../authContext/getUseContext';

export async function loanSeekerDetailsLoader() {
  const isAuthenticated = localStorage.getItem('isAuthenticated');
  console.log(isAuthenticated);
  if (!isAuthenticated) throw redirect('/');

  const fetchedLoanSeekerDetails = await loanSeekerDetailsFetcher();
  const profileImageResponse = await loanSeekerProfileImgLoaderFun();

  return { fetchedLoanSeekerDetails, profileImageResponse };
}

const loanSeekerDetailsFetcher = async () => {
  try {
    const response = await api.get('/api/v1/loanSeekerDetails');
    if (response.status == 200) {
      return response;
    }
    return null;
  } catch (error) {
    console.log(error.response?.status);
    if (error.response?.status == 400) return error.response;
  }
};

export async function loadLoanSeekerProfileData() {
  const isAuthenticated = document.cookie.includes('auth=true');
  console.log(isAuthenticated);
  if (!isAuthenticated) throw redirect('/');

  const profileDataResponse = await loanSeekerProfileDataFetcingFun();
  const profileImageResponse = await loanSeekerProfileImgLoaderFun();

  return { profileDataResponse, profileImageResponse };
}

const loanSeekerProfileDataFetcingFun = async () => {
  try {
    const response = await api.get('/api/v1/loanSeekerProfileDetails');
    if (response.status == 200) return response;
  } catch (error) {
    if (error.response?.status == 400) return error.response;
  }
};

const loanSeekerProfileImgLoaderFun = async () => {
  try {
    const response = await api.get('/api/v1/loanSeekerProfileImg', {
      responseType: 'blob',
    });

    if (response.status == 200) return response;
  } catch (error) {
    if (error.response.status == 400) return error.response;
    if (error.response.status == 500) return error.response;
    if (error.response.status == 404) return error.response;
  }
};
