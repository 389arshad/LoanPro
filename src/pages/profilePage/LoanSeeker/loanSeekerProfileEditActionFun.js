import api from '../../util/api';
export async function updateLoanSeekerDetailsAction({ request }) {
  try {
    const data = await request.json();
    const response = await api.put('/api/v1/loanSeekerUpdate', data);
    if (response.status == 200) {
      return response;
    }
  } catch (error) {
    if (error.response?.status == 400) {
      return error.response;
    }
  }
}
