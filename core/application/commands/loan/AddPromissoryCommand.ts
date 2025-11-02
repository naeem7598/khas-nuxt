import BaseCommand from "~/core/application/commands/baseCommands";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";
import type {IEAddPromissory} from "~/core/domain/entities/loan/IEAddPromissory";
import type {IVAddPromissory} from "~/core/application/viewModels/loans/IVAddPromissory";

export class AddPromissoryCommand extends BaseCommand<IVAddPromissory, IVResultObject<boolean>, IEAddPromissory, IEResultObject<boolean>>{
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }

    protected override doAction(params: IEAddPromissory): Promise<IEResultObject<boolean> | null> {
        return this.loanRepo.addPromissory(params);
    }
}