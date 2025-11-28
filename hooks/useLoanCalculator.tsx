// hooks/useLoanCalculator.tsx
import { useCallback } from "react";

export type LoanInputs = {

  clientName?: string;
  clientId?: string;
  clientPhone?: string;
  clientEmail?: string;

  amount: number;
  commissionPercent?: number;
  annualInterestPercent: number;
  termMonths: number;

  disbursementDate: string; 
  firstPaymentDate?: string; 
  extraPaymentAtMonth?: number;
  extraPaymentAmount?: number;


  interestLateAnnualPercent?: number; 
  daysLateForMonth?: (k: number) => number;
};


export type AmortizationRow = {
  no: number;
  date: string;
  days: number;
  interest: number;
  principal: number;
  svsd: number;
  paymentWithoutSVSD: number;
  interestMoratorio: number;
  totalPayment: number;
  extraPayment: number;
  balance: number;
};

const toDate = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const formatDate = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};
const daysBetween = (a: Date, b: Date) =>
  Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
const addMonths = (date: Date, months: number) => {
  const d = new Date(date);
  const m = d.getMonth();
  d.setMonth(m + months);
  if (d.getDate() !== date.getDate()) d.setDate(0);
  return d;
};

export default function useLoanCalculator() {
  const computeSchedule = useCallback((inputs: LoanInputs) => {
    const {
      amount,
      commissionPercent = 0,
      annualInterestPercent,
      termMonths,
      disbursementDate,
      firstPaymentDate,
      extraPaymentAtMonth,
      extraPaymentAmount = 0,
      interestLateAnnualPercent = 0,
      daysLateForMonth,
    } = inputs;


    const commission = amount * (commissionPercent / 100);
    const financedAmount = amount + commission;


    const iMonthly = (annualInterestPercent / 100) / 12;
    let monthlyAnnuity = 0;
    if (iMonthly === 0) monthlyAnnuity = financedAmount / termMonths;
    else monthlyAnnuity = financedAmount * (iMonthly / (1 - Math.pow(1 + iMonthly, -termMonths)));

    const schedule: AmortizationRow[] = [];
    let balance = financedAmount;
    const disbDate = toDate(disbursementDate);
    const firstPay = firstPaymentDate ? toDate(firstPaymentDate) : addMonths(disbDate, 1);

    for (let k = 1; k <= termMonths; k++) {
      const payDate = addMonths(firstPay, k - 1);
      const prevDate = k === 1 ? disbDate : addMonths(firstPay, k - 2);
      const days = daysBetween(prevDate, payDate);


      const interest = +(balance * (annualInterestPercent / 100) / 360 * days);


      const paymentWithoutSVSD = monthlyAnnuity;

      let principal = paymentWithoutSVSD - interest;
      if (principal < 0) principal = 0;

      let svsd = +(balance * 0.0015);
      if (svsd < 2) svsd = 2;


      const daysLate = typeof daysLateForMonth === "function" ? (daysLateForMonth(k) || 0) : 0;
      let interestMoratorio = 0;
      if (daysLate > 0 && interestLateAnnualPercent > 0) {
        interestMoratorio = +(balance * (interestLateAnnualPercent / 100) / 360 * daysLate);
      }

   
      const extra = extraPaymentAtMonth === k ? extraPaymentAmount : 0;


      const totalPrincipalApplied = principal + extra;

      let nextBalance = +(balance - totalPrincipalApplied);

      if (nextBalance < 0) {


        const over = -nextBalance;

        const adjustedExtra = Math.max(0, extra - over);

        const adjustedPrincipal = Math.max(0, totalPrincipalApplied - over - adjustedExtra);
        principal = adjustedPrincipal;
        nextBalance = 0;
      }

      const totalPayment = +(paymentWithoutSVSD + svsd + interestMoratorio);

      schedule.push({
        no: k,
        date: formatDate(payDate),
        days,
        interest: +interest.toFixed(2),
        principal: +principal.toFixed(2),
        svsd: +svsd.toFixed(2),
        paymentWithoutSVSD: +paymentWithoutSVSD.toFixed(2),
        interestMoratorio: +interestMoratorio.toFixed(2),
        totalPayment: +totalPayment.toFixed(2),
        extraPayment: +extra.toFixed(2),
        balance: +nextBalance.toFixed(2),
      });

      balance = nextBalance;
      if (balance <= 0) break;
    }

    return {
      financedAmount: +financedAmount.toFixed(2),
      monthlyAnnuity: +monthlyAnnuity.toFixed(2),
      schedule,
    };
  }, []);

  return { computeSchedule };
}
