import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IELoanList} from "~/core/domain/entities/loan/IELoanList";
import type {IVResultList} from "~/core/application/viewModels/comman/IVResultList";
import type {IVLoanList} from "~/core/application/viewModels/loans/IVLoanList";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";

export class LoansListQuery extends BaseQuery<string, IVResultList<IVLoanList>, string, IEResultList<IELoanList>> {
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }

    protected override doAction(loanNumber: string): Promise<IEResultList<IELoanList> | null> {
        return this.loanRepo.loansList(loanNumber);
    }
}