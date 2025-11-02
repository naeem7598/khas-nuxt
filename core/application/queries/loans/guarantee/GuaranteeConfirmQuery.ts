import BaseQuery from "~/core/application/queries/baseQueries";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";

export class GuaranteeConfirmQuery extends BaseQuery<string, IVResultObject<boolean>, string, IEResultObject<boolean>>{
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }

    protected override doAction(loanKey: string): Promise<IEResultObject<boolean> | null> {
        return this.loanRepo.guaranteeConfirm(loanKey);
    }
}