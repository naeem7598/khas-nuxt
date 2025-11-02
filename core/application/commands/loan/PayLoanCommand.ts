import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEPayInstallment} from "~/core/domain/entities/loan/IEPayInstallment";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVPayInstallment} from "~/core/application/viewModels/loans/IVPayInstallment";
import {inject} from "vue";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";

export class PayLoanCommand extends BaseCommand<IVPayInstallment, IVResultObject<any>, IEPayInstallment, IEResultObject<any>> {
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }
    protected override doAction(params: IEPayInstallment): Promise<IEResultObject<any> | null> {
        return this.loanRepo.payLoan(params);
    }
}