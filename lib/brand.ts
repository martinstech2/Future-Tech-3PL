export const brand = {
 name: 'FUTURE TECH 3PL',
 address: { lines: ['Suite 200, 638 11 Avenue SW','Calgary, Alberta T2R 0E2','Canada'], provider: 'Astra Business Centre', status: 'Proposed virtual office address — pending confirmation. Not a warehouse or operational facility.' },
 email: process.env.BUSINESS_EMAIL || '',
 phone: process.env.BUSINESS_PHONE || '',
 url: process.env.SITE_URL || (process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : 'http://localhost:3000'),
};
export const deliveryConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.INQUIRY_FROM && process.env.INQUIRY_TO);
export const primaryNav = [{label:'Solutions',href:'/services'},{label:'Industries',href:'/industries'},{label:'Warehousing',href:'/warehousing'},{label:'Technology',href:'/technology'},{label:'About',href:'/about'},{label:'Contact',href:'/contact'}];
