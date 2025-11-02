export interface IEDepositTransfer {
    id: number,
    ourceDepositNumber: string,
    destinationDepositNumber: string,
    sourceComment: string,
    destinationComment: string,
    destinationDepositOwnerName: string,
    amount: number,
    transferKey: string,
    exceptionMessage: string,
    state: number,
    stateText: string,
    responseDateFa: string,
    responseTime: string,
    refNo: string,
    stan: string,
    description: string
}