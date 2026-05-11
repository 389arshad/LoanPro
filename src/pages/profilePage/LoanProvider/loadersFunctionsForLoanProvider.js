import api from '../../util/api';

export const loanProviderDetailsLoader = async function () {
  let loanProviderDetailsContainer = {};
  const profilePicData = await loadLoanPRoviderProfile();
  const loanProviderDetailsData = await loanProviderDetailsDataFetcing();
  loanProviderDetailsContainer = {
    ...loanProviderDetailsContainer,
    loanProviderDetailsData,
    profilePicData,
  };

  return loanProviderDetailsContainer;
};

const loanProviderDetailsDataFetcing = async () => {
  try {
    const response = await api.get('/api/v1/loanProviderDetails');
    if (response.status == 200) {
      return response;
    }
  } catch (error) {
    if (error.response?.status == 400) {
      return error.response;
    }
  }
};

const loadLoanPRoviderProfile = async () => {
  try {
    const response = await api.get('/api/v1/loanProviderProfileImg', {
      responseType: 'blob',
    });

    if (response.status == 200) return response;
  } catch (error) {
    if (error.response.status == 404) {
      return error.response;
    }
  }

  // if (response.status == 200) {
  //   const data = response.data;

  //   const dataUrl = URL.createObjectURL(data);
  //   imgRef.current.src = dataUrl;
  //   console.log(data);
  // }
};

const loanProviderProfileDataFetching = async () => {
  try {
    const response = await api.get('/api/v1/loanProviderProfileDetails');

    if (response.status == 200) return response;
  } catch (error) {
    if (error.response.status == 400) return error.response;
  }
};

export const loanProviderProfileDataLoader = async () => {
  let allProfileData = {};

  const profileDetailsData = await loanProviderProfileDataFetching();
  const profilePicData = await loadLoanPRoviderProfile();

  allProfileData = { ...allProfileData, profileDetailsData, profilePicData };
  // allProfileData = { ...allProfileData, profilePicData };

  return allProfileData;
};
