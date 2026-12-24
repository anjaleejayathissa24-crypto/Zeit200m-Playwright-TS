const partnerBaseURL = 'https://partnertest.200m.website';
const testHubBaseURL = 'https://testhub.200m.website';

export const environment = {
  baseURL: process.env.BASE_URL || partnerBaseURL,
  partnerBaseURL: process.env.PARTNER_BASE_URL || process.env.BASE_URL || partnerBaseURL,
  testHubBaseURL: process.env.TESTHUB_BASE_URL || testHubBaseURL,
  apiBaseURL: process.env.API_BASE_URL || process.env.PARTNER_BASE_URL || process.env.BASE_URL || partnerBaseURL,
};
