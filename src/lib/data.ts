export const TICKERS = [
  { sym: "HDFC", name: "HDFC Bank", price: 1642.50, change: +12.35, pct: +0.76, vol: "12.4M" },
  { sym: "ICICI", name: "ICICI Bank", price: 1089.20, change: -8.40, pct: -0.77, vol: "9.8M" },
  { sym: "SBIN", name: "State Bank", price: 812.75, change: +5.90, pct: +0.73, vol: "18.2M" },
  { sym: "KOTAK", name: "Kotak Bank", price: 1920.00, change: -14.60, pct: -0.75, vol: "4.1M" },
  { sym: "AXIS", name: "Axis Bank", price: 1124.40, change: +3.20, pct: +0.29, vol: "7.3M" },
  { sym: "PAYTM", name: "Paytm", price: 342.80, change: -2.10, pct: -0.61, vol: "5.6M" },
];

export const TRANSACTIONS = [
  { id: "TXN-8821", user: "Aditya Shah", type: "CR", amount: 45000, status: "OK", date: "20/03 10:24", category: "Salary", bank: "HDFC", method: "NEFT", risk: "LOW" },
  { id: "TXN-8820", user: "Riya Kapoor", type: "DR", amount: 12500, status: "PEND", date: "20/03 09:45", category: "Investment", bank: "ICICI", method: "UPI", risk: "LOW" },
  { id: "TXN-8819", user: "Manish Gupta", type: "TR", amount: 78000, status: "OK", date: "19/03 15:12", category: "Wire", bank: "SBI", method: "RTGS", risk: "MED" },
  { id: "TXN-8818", user: "Sneha Patel", type: "DR", amount: 3200, status: "FAIL", date: "19/03 14:50", category: "Shopping", bank: "AXIS", method: "CARD", risk: "HIGH" },
  { id: "TXN-8817", user: "Vikram Nair", type: "CR", amount: 92000, status: "OK", date: "18/03 11:30", category: "Inv. Return", bank: "KOTAK", method: "NEFT", risk: "LOW" },
  { id: "TXN-8816", user: "Ananya Roy", type: "TR", amount: 15000, status: "PEND", date: "18/03 09:00", category: "Rent", bank: "HDFC", method: "IMPS", risk: "LOW" },
  { id: "TXN-8815", user: "Rahul Mehta", type: "DR", amount: 5600, status: "OK", date: "17/03 16:30", category: "Utilities", bank: "SBI", method: "UPI", risk: "LOW" },
  { id: "TXN-8814", user: "Pooja Singh", type: "CR", amount: 120000, status: "OK", date: "17/03 13:15", category: "Business", bank: "ICICI", method: "RTGS", risk: "HIGH" },
  { id: "TXN-8813", user: "Karan Bhatia", type: "DR", amount: 8900, status: "FAIL", date: "16/03 15:45", category: "Travel", bank: "AXIS", method: "CARD", risk: "HIGH" },
  { id: "TXN-8812", user: "Divya Iyer", type: "TR", amount: 25000, status: "OK", date: "16/03 11:00", category: "Family", bank: "HDFC", method: "IMPS", risk: "LOW" },
];

export const ACCOUNTS = [
  { id: "ACC-001", name: "Primary Savings", number: "****4521", balance: 482310, type: "SAV", bank: "HDFC", change: +2.4 },
  { id: "ACC-002", name: "Current Account", number: "****8834", balance: 1234890, type: "CUR", bank: "ICICI", change: +5.1 },
  { id: "ACC-003", name: "Fixed Deposit", number: "****2210", balance: 800000, type: "FD", bank: "SBI", change: +7.2 },
  { id: "ACC-004", name: "Investment Portfolio", number: "****6678", balance: 2341200, type: "INV", bank: "KOTAK", change: -1.3 },
];

export const INTRADAY = [
  { t: "09:15", v: 48200 }, { t: "09:30", v: 49100 }, { t: "10:00", v: 47800 },
  { t: "10:30", v: 51200 }, { t: "11:00", v: 50600 }, { t: "11:30", v: 52400 },
  { t: "12:00", v: 51900 }, { t: "12:30", v: 53800 }, { t: "13:00", v: 52100 },
  { t: "13:30", v: 55200 }, { t: "14:00", v: 56800 }, { t: "14:30", v: 54900 },
  { t: "15:00", v: 57200 }, { t: "15:30", v: 58000 },
];

export const WEEKLY = [
  { d: "MON", vol: 42000, txns: 142 }, { d: "TUE", vol: 65000, txns: 198 },
  { d: "WED", vol: 55000, txns: 174 }, { d: "THU", vol: 78000, txns: 234 },
  { d: "FRI", vol: 92000, txns: 287 },
];

export const ALERTS = [
  { code: "FRAUD-001", msg: "Unusual activity on ****8818", level: "HIGH", time: "14:50" },
  { code: "LIMIT-002", msg: "Daily limit 85% reached ****8834", level: "MED", time: "13:22" },
  { code: "LOGIN-003", msg: "New device login — IP: 103.24.81.xx", level: "HIGH", time: "11:04" },
  { code: "WIRE-004", msg: "Large wire >₹50K: Manish Gupta", level: "MED", time: "15:12" },
];

export const MONTHLY = [
  { m: "OCT", inc: 4200, exp: 3100 }, { m: "NOV", inc: 4800, exp: 3400 },
  { m: "DEC", inc: 5200, exp: 3800 }, { m: "JAN", inc: 4600, exp: 3200 },
  { m: "FEB", inc: 5100, exp: 3600 }, { m: "MAR", inc: 5800, exp: 3900 },
];
