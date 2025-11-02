import type {IETransferReportFilter} from "~/core/domain/entities/report/IETransferReportFilter";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IETransferReport} from "~/core/domain/entities/report/IETransferReport";
import type {IEUserPaymentStatistic} from "~/core/domain/entities/report/IEUserPaymentStatistic";

export interface ReportRepo {
    transferReport(filter: IETransferReportFilter): Promise<IEResultList<IETransferReport> | null>
    userPaymentReport(): Promise<IEResultList<IEUserPaymentStatistic> | null>
}