import BaseRepository from "~/infrastructure/server/defaultServer/base/BaseRepository";
import type {IETransferReportFilter} from "~/core/domain/entities/report/IETransferReportFilter";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IETransferReport} from "~/core/domain/entities/report/IETransferReport";
import type {ReportRepo} from "~/core/domain/repository/report/reportRepo";
import type {IEUserPaymentStatistic} from "~/core/domain/entities/report/IEUserPaymentStatistic";

export class TransferReportService extends BaseRepository implements ReportRepo {
    constructor() {
        super(useRuntimeConfig().public.baseUrl, '');
    }

    transferReport(filter: IETransferReportFilter): Promise<IEResultList<IETransferReport> | null> {
        return this.http.post('report/payment/transfer', filter)
    }

    userPaymentReport(): Promise<IEResultList<IEUserPaymentStatistic> | null> {
        return this.http.get('report/statistic/userPayment');
    }

}