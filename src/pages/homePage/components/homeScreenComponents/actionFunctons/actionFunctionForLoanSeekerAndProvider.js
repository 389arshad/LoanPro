import api from '../../../../util/api';

export async function loanProviderRegistrationAction({ request }) {
  const data = await request.formData();
  const type = data.get('type');

  if (type == 'loanProvider') {
    const loanProviderData = {
      firstName: data.get('firstName'),
      lastName: data.get('lastName'),
      mobile: data.get('mobile'),
      email: data.get('email'),
      companyName: data.get('companyName'),
      licenceId: data.get('licenseId'),
      pwd: data.get('pwd'),
    };

    try {
      const responseData = await api.post(
        'api/v1/register/loanProvider',
        loanProviderData
      );
      return responseData;
    } catch (error) {
      if (error.response?.status == 400) {
        return error.response;
      } else if (error.response?.status == 409) {
        return error.response;
      }
    }
  }

  if (type == 'loanSeeker') {
    const loanSeekerData = {
      firstName: data.get('firstName'),
      lastName: data.get('lastName'),
      mobile: data.get('mobile'),
      email: data.get('email'),
      pwd: data.get('pwd'),
    };

    try {
      const responseData = await api.post(
        'api/v1/register/loanSeeker',
        loanSeekerData
      );
      return responseData.status == 201 && responseData;
    } catch (error) {
      if (error.response?.status == 400) return error.response;
      else if (error.response?.status == 409) {
        return error.response;
      }
    }
  }
}
