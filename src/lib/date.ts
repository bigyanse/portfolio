// Fixed time zone so the server and the browser format the same month
const formatter = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export const formatMonth = (date: Date) => formatter.format(date);
