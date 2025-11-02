import BaseCommand from "~/core/application/commands/baseCommands";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";
import type {IVGuaranteeDeleteParam} from "~/core/application/viewModels/loans/guaranty/IVGuaranteeDeleteParam";
import type {IEGuaranteeDeleteParam} from "~/core/domain/entities/loan/IEGuaranteeDeleteParam";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";

export class GuaranteeDeleteCommand extends BaseCommand<IVGuaranteeDeleteParam, IVResultObject<boolean>, IEGuaranteeDeleteParam, IEResultObject<boolean>> {
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }

    protected override doAction(params: IEGuaranteeDeleteParam): Promise<IEResultObject<boolean> | null> {
        return this.loanRepo.guaranteeDelete(params.loanKey, params.id);
    }
}