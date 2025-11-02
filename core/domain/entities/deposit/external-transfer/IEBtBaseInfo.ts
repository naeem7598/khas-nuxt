import type {IEBtCycle} from "~/core/domain/entities/deposit/external-transfer/IEBtCycle";

export interface IEBtBaseInfo {
    wageAmount:number,
    cycles:Array<IEBtCycle>
}