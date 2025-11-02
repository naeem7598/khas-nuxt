import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEDigitalLoanGuaranteeCommit} from "~/core/domain/entities/loan/IEDigitalLoanGuaranteeCommit";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {
    IVDigitalLoanGuaranteeCommit
} from "~/core/application/viewModels/loans/guaranty/IVDigitalLoanGuaranteeCommit";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";

export class GuaranteeCommitCommand extends BaseCommand<IVDigitalLoanGuaranteeCommit, IVResultObject<boolean>, IEDigitalLoanGuaranteeCommit, IEResultObject<boolean>>{
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }
    protected override doAction(params: IEDigitalLoanGuaranteeCommit): Promise<IEResultObject<boolean> | null> {
        return this.loanRepo.guaranteeCommit(params);
    }
}