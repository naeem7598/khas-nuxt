import type {IEBtBaseInfo} from "~/core/domain/entities/deposit/external-transfer/IEBtBaseInfo";

export interface IEExternalTransfer {
    transferServiceType: number,
    destinationIbanNumber:  string ,
    cardNumber:string,
    destinationDepositNumber: string,
    amount: number,
    description:  string ,
    trakingNumber:  string ,
    sourceDepositNumber:  string ,
    mobile:  string ,
    otp:  string,
    pan:string,
    DestinationPAN:string,
    baseInfo:IEBtBaseInfo
}