import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEGuarantee} from "~/core/domain/entities/loan/IEGuarantee";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVGuarantee} from "~/core/application/viewModels/loans/guaranty/IVGuarantee";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";

export class GuaranteeQuery extends BaseQuery<null, IVResultObject<IVGuarantee>, null, IEResultObject<IEGuarantee>>{
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }
    protected override doAction(params: null): Promise<IEResultObject<IEGuarantee> | null> {
        return this.loanRepo.guarantee();
    }
}