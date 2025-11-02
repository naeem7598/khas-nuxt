import type {IVBaseFilter} from "~/core/application/viewModels/comman/IVBaseFilter";

export interface IETransferReportFilter extends IVBaseFilter{
    referenceId: string,
    destinationIban: string,
    sourceDeposit: string,
    status: number,
    type:number
}