import type {IELoanDetail} from "~/core/domain/entities/loan/IELoanDetail";

export interface IELoanList {
    amount: number;
    stateText: string;
    status: number;
    automaticPaymentAccountNumber: string;
    cbLoanNumber: string;
    countOfMaturedUnpaid: number;
    countOfPaid: number;
    countOfUnpaid: number;
    currency: string;
    discount: number;
    loanRows: IELoanDetail[];
    penalty: number;
    state: number;
    totalMaturedUnpaidAmount: number;
    totalPaidAmount: number;
    totalRecord: number;
    totalUnpaidAmount: number;
}