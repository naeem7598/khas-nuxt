import BaseQuery from "~/core/application/queries/baseQueries";
import type {IESetChequeIssuer} from "~/core/domain/entities/loan/IESetChequeIssuer";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IEChequeIssuer} from "~/core/domain/entities/loan/IEChequeIssuer";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";
import type {IVSetChequeIssuer} from "~/core/application/viewModels/loans/guaranty/IVSetChequeIssuer";
import type {IVChequeIssuer} from "~/core/application/viewModels/loans/guaranty/IVChequeIssuer";
import BaseCommand from "~/core/application/commands/baseCommands";

export class SetChequeIssuersCommand extends BaseCommand<IVSetChequeIssuer, IEResultList<IVChequeIssuer>, IESetChequeIssuer, IEResultList<IEChequeIssuer>>{
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }

    protected override doAction(params: IESetChequeIssuer): Promise<IEResultList<IEChequeIssuer> | null> {
        return this.loanRepo.setChequeIssuers(params);
    }
}