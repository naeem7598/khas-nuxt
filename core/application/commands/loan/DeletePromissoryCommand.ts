import BaseCommand from "~/core/application/commands/baseCommands";
import type {IVGuaranteeDeleteParam} from "~/core/application/viewModels/loans/guaranty/IVGuaranteeDeleteParam";
import type {IEGuaranteeDeleteParam} from "~/core/domain/entities/loan/IEGuaranteeDeleteParam";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";

export class DeletePromissoryCommand extends BaseCommand<IVGuaranteeDeleteParam, IVResultObject<boolean>, IEGuaranteeDeleteParam, IEResultObject<boolean>> {
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }

    protected override doAction(params: IEGuaranteeDeleteParam): Promise<IEResultObject<boolean> | null> {
        return this.loanRepo.deletePromissory(params.loanKey, params.id);
    }
}