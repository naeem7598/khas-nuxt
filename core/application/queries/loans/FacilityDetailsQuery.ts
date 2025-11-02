import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEFacilityDetail} from "~/core/domain/entities/loan/IEFacilityDetail";
import type {IVResultList} from "~/core/application/viewModels/comman/IVResultList";
import type {IVFacilityDetail} from "~/core/application/viewModels/loans/IVFacilityDetail";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import {inject} from "vue";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";

export class FacilityDetailsQuery extends BaseQuery<string, IVResultList<IVFacilityDetail>, string, IEResultList<IEFacilityDetail>> {
    protected loanRepo: LoanRepo;

    constructor() {
        super();
        this.loanRepo = inject('loanService') as LoanRepo;
    }

    protected override doAction(loanNumber: string): Promise<IEResultList<IEFacilityDetail> | null> {
        return this.loanRepo.facilityDetails(loanNumber);
    }
}