import type {IEExternalTransferException} from "~/core/domain/entities/deposit/external-transfer/IEExternalTransferException";

export interface IEExternalTransferOut {
    bankReferenceId : string,
    skoReferenceId : string,
    Errors:Array<IEExternalTransferException>,
    status:number,
    statusText:string,
    trakingNumber:string,
    requestDate:string,
    requestTime:string,
}