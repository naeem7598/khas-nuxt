export interface IEPayInstallment {
    id: number;
    paymentType: number;
    amount: number;
    loanNumber: string;
    sourceDepositNumber: number;
    paymentRequest: PaymentRequest,
}
export interface PaymentRequest {
    type: number;
    amount: number;
}