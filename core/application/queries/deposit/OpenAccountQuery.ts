import BaseQuery from "~/core/application/queries/baseQueries";
import type {DepositRepo} from "~/core/domain/repository/deposit/depositRepo";
import {inject} from "vue";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";

export class OpenAccountQuery extends BaseQuery<string, IVResultObject<boolean>, string, IEResultObject<boolean>> {
    protected depositRepo: DepositRepo;

    constructor() {
        super();
        this.depositRepo = inject('depositService') as DepositRepo;
    }

    protected override doAction(depositNumber: string): Promise<IEResultObject<boolean> | null> {
        return this.depositRepo.openAccount(depositNumber);
    }
}