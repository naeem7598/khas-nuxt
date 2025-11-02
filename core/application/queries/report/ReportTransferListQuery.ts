import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IETransferReport} from "~/core/domain/entities/report/IETransferReport";
import type {IETransferReportFilter} from "~/core/domain/entities/report/IETransferReportFilter";
import type {IVResultList} from "~/core/application/viewModels/comman/IVResultList";
import type {IVTransferReport} from "~/core/application/viewModels/report/IVTransferReport";
import {inject} from "vue";
import type {ReportRepo} from "~/core/domain/repository/report/reportRepo";

export class ReportTransferListQuery extends BaseQuery<IETransferReportFilter, IVResultList<IVTransferReport>, IETransferReportFilter, IEResultList<IETransferReport>>{
    protected reportRepo: ReportRepo;

    constructor() {
        super();
        this.reportRepo = inject('transferReportService') as ReportRepo;
    }

    protected override doAction(params: IETransferReportFilter): Promise<IEResultList<IETransferReport> | null> {
        return this.reportRepo.transferReport(params);
    }
}