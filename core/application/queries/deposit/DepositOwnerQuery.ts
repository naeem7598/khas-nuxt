import BaseQuery from "~/core/application/queries/baseQueries";
import type {IVDepositOwnerParam} from "~/core/application/viewModels/deposit/internaTransfer/IVDepositOwnerParam";
import type {IEDepositOwnerParam} from "~/core/domain/entities/deposit/IEDepositOwnerParam";
import type {IEExternalTransferOut} from "~/core/domain/entities/deposit/external-transfer/IEExternalTransferOut";
import type {
    IVExternalTransferOut
} from "~/core/application/viewModels/deposit/external-transfer/IVExternalTransferOut";
import type {DepositRepo} from "~/core/domain/repository/deposit/depositRepo";
import {inject} from "vue";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";

export class DepositOwnerQuery extends BaseQuery<IVDepositOwnerParam, IVResultObject<IVExternalTransferOut>, IEDepositOwnerParam, IEResultObject<IEExternalTransferOut>>{
    protected depositRepo: DepositRepo;

    constructor() {
        super();
        this.depositRepo = inject('depositService') as DepositRepo;
    }
    protected override doAction(params: IEDepositOwnerParam, token?: string): Promise<IEResultObject<IEExternalTransferOut> | null> {
        return this.depositRepo.getDepositOwner(params.sourceDepositNumber,params.destinationDepositNumber);
    }
}