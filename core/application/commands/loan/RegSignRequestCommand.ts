import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";
import BaseCommand from "~/core/application/commands/baseCommands";

export class RegSignRequestCommand extends BaseCommand<null, IVResultObject<string>, null, IEResultObject<string>> {
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }
    protected override doAction(params: null): Promise<IEResultObject<string> | null> {
        return this.loanRepo.regSignRequest();
    }
}