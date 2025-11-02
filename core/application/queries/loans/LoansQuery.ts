import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEFacilityDetail} from "~/core/domain/entities/loan/IEFacilityDetail";
import type {IVResultList} from "~/core/application/viewModels/comman/IVResultList";
import type {IELoan} from "~/core/domain/entities/loan/IELoan";
import type {IVLoan} from "~/core/application/viewModels/loans/IVLoan";
import {inject} from "vue";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";

export class LoansQuery extends BaseQuery<null, IVResultList<IVLoan>, null, IEResultList<IELoan>> {
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }
    protected override doAction(params: null): Promise<IEResultList<IELoan> | null> {
        return this.loanRepo.loans();
    }
}