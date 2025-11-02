import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IEUserPaymentStatistic} from "~/core/domain/entities/report/IEUserPaymentStatistic";
import type {IVResultList} from "~/core/application/viewModels/comman/IVResultList";
import type {IVUserPaymentStatistic} from "~/core/application/viewModels/report/IVUserPaymentStatistic";
import type {ReportRepo} from "~/core/domain/repository/report/reportRepo";
import {inject} from "vue";

export class UserPaymentReportQuery extends BaseQuery<null, IVResultList<IVUserPaymentStatistic>, null, IEResultList<IEUserPaymentStatistic>> {
    protected reportRepo: ReportRepo;

    constructor() {
        super();
        this.reportRepo = inject('transferReportService') as ReportRepo;
    }

    protected override doAction(params: null, token?: string): Promise<IEResultList<IEUserPaymentStatistic> | null> {
        return this.reportRepo.userPaymentReport();
    }
}