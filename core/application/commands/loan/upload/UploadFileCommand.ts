import BaseCommand from "~/core/application/commands/baseCommands";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";

export class UploadFileCommand extends BaseCommand<FormData, IVResultObject<boolean>, FormData, IEResultObject<boolean>> {
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }
    protected override doAction(params: FormData): Promise<IEResultObject<boolean> | null> {
        return this.loanRepo.uploadFile(params);
    }
}