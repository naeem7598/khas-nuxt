import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEDepositTransfer} from "~/core/domain/entities/deposit/internal-transfer/IEDepositTransfer";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IVDepositTransfer} from "~/core/application/viewModels/deposit/internaTransfer/IVDepositTransfer";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {DepositRepo} from "~/core/domain/repository/deposit/depositRepo";
import {inject} from "vue";

export class DepositTransferCommand extends BaseCommand<IVDepositTransfer, IVResultObject<IVDepositTransfer>, IEDepositTransfer, IEResultObject<IEDepositTransfer>>{
    protected depositRepo: DepositRepo;

    constructor() {
        super();
        this.depositRepo = inject('depositService') as DepositRepo;
    }

protected override doAction(params: IEDepositTransfer, token?: string): Promise<IEResultObject<IEDepositTransfer> | null> {
    return this.depositRepo.depositTransfer(params);
}
}