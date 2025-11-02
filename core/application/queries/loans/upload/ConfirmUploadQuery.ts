import BaseQuery from "~/core/application/queries/baseQueries";
import type {IVConfirmUploadParam} from "~/core/application/viewModels/loans/upload/IVConfirmUploadParam";
import type {IEConfirmUploadParam} from "~/core/domain/entities/loan/upload/IEConfirmUploadParam";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";

export class ConfirmUploadQuery extends BaseQuery<IVConfirmUploadParam, any, IEConfirmUploadParam, any>{
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }
    protected override doAction(params: IEConfirmUploadParam, token?: string): Promise<any> {
        return this.loanRepo.confirmUpload(params.nationalCode,params.loanKey,params.step);
    }
}