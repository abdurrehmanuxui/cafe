export const partnerKpis = [
  { label: 'Total Redemptions', value: '342', hint: '+18% vs Dec' },
  { label: 'Monthly Earnings', value: 'Rs. 148,500', hint: 'Net partner payout' },
  { label: 'Active Members', value: '128', hint: '42 repeat weekly' },
  { label: 'Pending Settlement', value: 'Rs. 34,200', hint: 'Next payout: 15 Jan' },
];

export const partnerRedemptions = [
  { time: '09:42 AM', id: 'CRM-8492-PK', item: 'Iced Spanish Latte', payout: 'Rs. 450', status: 'Verified' },
  { time: '10:05 AM', id: 'CRM-4108-PK', item: 'Classic Cappuccino', payout: 'Rs. 410', status: 'Verified' },
  { time: '10:18 AM', id: 'CRM-2201-PK', item: 'French Butter Croissant', payout: 'Rs. 360', status: 'Verified' },
];

export const partnerMenu = [
  { name: 'Iced Spanish Latte', cat: 'Signature Coffee', retail: 'Rs. 790', payout: 'Rs. 450', credit: '1 Coffee' },
  { name: 'Classic Cappuccino', cat: 'Hot Espresso', retail: 'Rs. 680', payout: 'Rs. 410', credit: '1 Coffee' },
  { name: 'French Butter Croissant', cat: 'Bakery', retail: 'Rs. 550', payout: 'Rs. 360', credit: '1 Snack' },
  { name: 'Cold Brew Tonic', cat: 'Seasonal', retail: 'Rs. 720', payout: 'Rs. 430', credit: '1 Coffee' },
];

export const partnerStaff = [
  { name: 'Usman Tariq', role: 'Branch Manager', phone: '+92 321 6640192', scans: '6' },
  { name: 'Hamza Tariq', role: 'Lead Barista (POS)', phone: '+92 301 7742091', scans: '14' },
  { name: 'Zainab Malik', role: 'Barista (POS)', phone: '+92 333 4129805', scans: '9' },
];

export const adminKpis = [
  { label: 'Total Users', value: '18,420', hint: '+14.2%' },
  { label: 'Active Subscribers', value: '6,840', hint: '89.4% retention' },
  { label: 'Monthly Recurring Rev', value: 'Rs. 27.3M', hint: 'ARPU Rs. 3,991' },
  { label: 'Total Redemptions', value: '42,190', hint: '31.4% margin' },
  { label: 'Partner Payouts', value: 'Rs. 18.7M', hint: '48 active cafés' },
];

export const adminQueue = [
  { cafe: 'Brew Lab Roastery', city: 'Faisalabad', mtd: '342', due: 'Rs. 148,500', status: 'Active' },
  { cafe: 'Coffee Wagera', city: 'Faisalabad', mtd: '210', due: 'Rs. 89,400', status: 'Active' },
  { cafe: 'Second Cup D-Ground', city: 'Faisalabad', mtd: '164', due: 'Rs. 71,200', status: 'Payout due' },
  { cafe: 'Gloria Jean’s Clifton', city: 'Karachi', mtd: '0', due: 'Rs. 0', status: 'Onboarding' },
];

export const adminCustomers = [
  { name: 'Alex Mercer', id: 'CRM-8492-PK', plan: 'Coffee Lover', city: 'Faisalabad' },
  { name: 'Sara Khan', id: 'CRM-4108-PK', plan: 'Premium', city: 'Lahore' },
  { name: 'Usman Ali', id: 'CRM-2201-PK', plan: 'Starter', city: 'Karachi' },
];

export const fraudLogs = [
  { at: '15 Dec · 10:04 AM', id: 'CRM-7712-PK', cafe: 'Second Cup Gulberg', signal: 'Duplicate QR scan within 20s', resolution: 'Blocked' },
  { at: '15 Dec · 08:31 AM', id: 'CRM-1904-PK', cafe: 'Coffee Wagera', signal: 'Expired screenshot token', resolution: 'Rejected' },
];

export const auditLogs = [
  { at: '15 Dec · 11:02 AM', actor: 'ops@crema.pk', action: 'Approved partner: Gloria Jean’s Clifton' },
  { at: '14 Dec · 6:40 PM', actor: 'ops@crema.pk', action: 'Updated Coffee Lover payout Rs. 450' },
  { at: '14 Dec · 9:12 AM', actor: 'system', action: 'Settlement batch PK-JAN-12 released' },
];

export const cityOps = [
  { name: 'Faisalabad', detail: '9 Partner Cafés · 1,420 Active Members', status: 'Live' },
  { name: 'Lahore', detail: '16 Partner Cafés · 2,410 Active Members', status: 'Live' },
  { name: 'Islamabad', detail: '11 Partner Cafés · 1,380 Active Members', status: 'Live' },
  { name: 'Karachi', detail: '12 Partner Cafés · 1,630 Active Members', status: 'Live' },
];
