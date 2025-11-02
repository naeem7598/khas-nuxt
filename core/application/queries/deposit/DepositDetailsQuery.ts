import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEDeposit} from "~/core/domain/entities/deposit/IEDeposit";
import type {IVDepositList} from "~/core/application/viewModels/deposit/IVDepositList";
import type {DepositRepo} from "~/core/domain/repository/deposit/depositRepo";
import {inject} from "vue";

export class DepositDetailsQuery extends BaseQuery<string, IEResultObject<IVDepositList>, string, IEResultObject<IEDeposit>> {
    protected depositRepo: DepositRepo;

    constructor() {
        super();
        this.depositRepo = inject('depositService') as DepositRepo;
    }

    protected override doAction(depositNumber: string): Promise<IEResultObject<IEDeposit> | null> {
        return this.depositRepo.getDepositDetails(depositNumber);
    }
}