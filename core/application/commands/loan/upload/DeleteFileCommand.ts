import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEDeleteFileParam} from "~/core/domain/entities/loan/upload/IEDeleteFileParam";
import type {IVDeleteFileParam} from "~/core/application/viewModels/loans/upload/IVDeleteFileParam";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";

export class DeleteFileCommand extends BaseCommand<IVDeleteFileParam, IVResultObject<boolean>, IEDeleteFileParam, IEResultObject<boolean>> {
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }

    protected override doAction(params: IEDeleteFileParam): Promise<IEResultObject<boolean> | null> {
        return this.loanRepo.deleteFile(params.nationalCode, params.loanKey, params.fileKey);
    }
}