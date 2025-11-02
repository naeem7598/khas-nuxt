import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IESignResponse} from "~/core/domain/entities/loan/IESignResponse";
import type {IESignRequestParam} from "~/core/domain/entities/loan/IESignRequestParam";
import type {IVSignRequestParam} from "~/core/application/viewModels/loans/IVSignRequestParam";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVSignResponse} from "~/core/application/viewModels/loans/IVSignResponse";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";

export class SignRequestCommand extends BaseCommand<IVSignRequestParam, IVResultObject<IVSignResponse>, IESignRequestParam, IEResultObject<IESignResponse>>{
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }
    protected override doAction(params: IESignRequestParam): Promise<IEResultObject<IESignResponse> | null> {
        return this.loanRepo.signRequest(params);
    }
}