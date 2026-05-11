import api from '../../util/api';
export const updateLoanProviderDetailsAction = async ({ request }) => {
  try {
    const data = await request.json();
    const response = await api.put('/api/v1/loanProviderUpdate', data);

    if (response.status == 200) {
      console.log(response.data);
      return response;
    }
  } catch (error) {
    if (error.response.status == 400) {
      console.log(error.response.data);
      return error.response;
    }
  }
};
