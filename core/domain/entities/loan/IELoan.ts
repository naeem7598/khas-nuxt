export interface IELoan {
    amount: number,
    beginDate: string,
    beginDateFa: string,
    branchCode: string,
    branchName: string,
    cbLoanNumber: string,
    currency: string,
    endDate: string,
    endDateFa: string,
    loanNumber: string,
    loanRemainder: number,
    payNumber: number,
    preAmount: number,
    status: number,
    type: string,
    statusText?: string;
}