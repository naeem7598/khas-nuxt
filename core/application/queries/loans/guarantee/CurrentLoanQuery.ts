import BaseQuery from "~/core/application/queries/baseQueries";
import type {IVGuarantee} from "~/core/application/viewModels/loans/guaranty/IVGuarantee";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";
import type {IEDigitalLoan} from "~/core/domain/entities/loan/IEDigitalLoan";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IVResultList} from "~/core/application/viewModels/comman/IVResultList";
import type {IVDigitalLoan} from "~/core/application/viewModels/loans/guaranty/IVDigitalLoan";

export class CurrentLoanQuery extends BaseQuery<null, IVResultList<IVDigitalLoan>, null, IEResultList<IEDigitalLoan>>{
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }
    protected override doAction(params: null): Promise<IEResultList<IEDigitalLoan> | null> {
        return this.loanRepo.getCurrentLoan();
    }
}