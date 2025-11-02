import BaseQuery from "~/core/application/queries/baseQueries";
import type {IVResultList} from "~/core/application/viewModels/comman/IVResultList";
import type {IVDepositList} from "~/core/application/viewModels/deposit/IVDepositList";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IEDeposit} from "~/core/domain/entities/deposit/IEDeposit";
import type {DepositRepo} from "~/core/domain/repository/deposit/depositRepo";
import {inject} from "vue";

export class MappedDepositsQuery extends BaseQuery<null, IVResultList<IVDepositList>, null, IEResultList<IEDeposit>> {
    protected depositRepo: DepositRepo;

    constructor() {
        super();
        this.depositRepo = inject('depositService') as DepositRepo;
    }
    protected override doAction(params:null): Promise<IEResultList<IEDeposit> | null> {
        return this.depositRepo.mappedDeposits();
    }
}