import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEExternalTransfer} from "~/core/domain/entities/deposit/external-transfer/IEExternalTransfer";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEExternalTransferOut} from "~/core/domain/entities/deposit/external-transfer/IEExternalTransferOut";
import type {IVExternalTransfer} from "~/core/application/viewModels/deposit/external-transfer/IVExternalTransfer";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {
    IVExternalTransferOut
} from "~/core/application/viewModels/deposit/external-transfer/IVExternalTransferOut";
import type {DepositRepo} from "~/core/domain/repository/deposit/depositRepo";
import {inject} from "vue";

export class ExternalTransferRequestCommand extends BaseCommand<IVExternalTransfer, IVResultObject<IVExternalTransferOut>, IEExternalTransfer, IEResultObject<IEExternalTransferOut>> {
    protected depositRepo: DepositRepo;

    constructor() {
        super();
        this.depositRepo = inject('depositService') as DepositRepo;
    }

    protected override doAction(params: IEExternalTransfer, token?: string): Promise<IEResultObject<IEExternalTransferOut> | null> {
        return this.depositRepo.externalTransferRequest(params);
    }
}