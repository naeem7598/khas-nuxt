import {LoansQuery} from "~/core/application/queries/loans/LoansQuery";
import {ReportTransferListQuery} from "~/core/application/queries/report/ReportTransferListQuery";
import {UserPaymentReportQuery} from "~/core/application/queries/report/UserPaymentReportQuery";

export default function (){
    const reportTransferListQuery = new ReportTransferListQuery();
    const userPaymentReportQuery = new UserPaymentReportQuery();
    return {
        reportTransferListQuery,
        userPaymentReportQuery
    }
}