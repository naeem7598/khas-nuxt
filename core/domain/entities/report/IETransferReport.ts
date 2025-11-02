export interface IETransferReport {
    id: number,
    transactionType: number,
    title: string,
    SourceAccount: string,
    destinationAccount: string,
    amount: number,
    regDateFa: string,
    regTime: string,
    status: number,
    statusText: string,
    refNo: number,
    description: string,
    ownDescription: string,
    destinationOwner:string
}