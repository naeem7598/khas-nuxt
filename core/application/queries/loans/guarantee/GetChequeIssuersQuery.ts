import BaseQuery from "~/core/application/queries/baseQueries";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IVResultList} from "~/core/application/viewModels/comman/IVResultList";
import type {IEChequeIssuer} from "~/core/domain/entities/loan/IEChequeIssuer";
import type {IVChequeIssuer} from "~/core/application/viewModels/loans/guaranty/IVChequeIssuer";

export class GetChequeIssuersQuery extends BaseQuery<string, IVResultList<IVChequeIssuer>, string, IEResultList<IEChequeIssuer>> {
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }

    protected override doAction(loanKey: string): Promise<IEResultList<IEChequeIssuer> | null> {
        return this.loanRepo.getChequeIssuers(loanKey);
    }
}