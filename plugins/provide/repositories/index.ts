import {DepositService} from "~/infrastructure/server/defaultServer/deposit-service";
import {SecurityService} from "~/infrastructure/server/defaultServer/security-service";
import {LoanService} from "~/infrastructure/server/defaultServer/loan-service";
import {CommonService} from "~/infrastructure/server/defaultServer/common-service";
import {CardService} from "~/infrastructure/server/defaultServer/card-service";
import {TransferReportService} from "~/infrastructure/server/defaultServer/transferReportService";

export default function (){
    const depositService = new DepositService();
    const userService = new SecurityService();
    const loanService = new LoanService();
    const cardService = new CardService();
    const transferReportService = new TransferReportService();
    const commonService = new CommonService();

    return {
        depositService,
        userService,
        loanService,
        cardService,
        transferReportService,
        commonService
    }
}