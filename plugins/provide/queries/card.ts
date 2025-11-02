import {GetRequestCardQuery} from "~/core/application/queries/card/GetRequestCardQuery";
import {GetCardStatementQuery} from "~/core/application/queries/card/GetCardStatementQuery";
import {GetCardIssuerQuery} from "~/core/application/queries/card/GetCardIssuerQuery";
import {GetActivationVerifyCardQuery} from "~/core/application/queries/card/GetActivationVerifyCardQuery";
import {GetActivationCardQuery} from "~/core/application/queries/card/GetActivationCardQuery";
import {FundTransferQuery} from "~/core/application/queries/card/FundTransferQuery";
import {FundInquiryQuery} from "~/core/application/queries/card/FundInquiryQuery";
import {CardsQuery} from "~/core/application/queries/card/cardsQuery";

export default function () {
    const getRequestCardQuery = new GetRequestCardQuery();
    const getCardStatementQuery = new GetCardStatementQuery();
    const getCardIssuerQuery = new GetCardIssuerQuery();
    const getActivationVerifyCardQuery = new GetActivationVerifyCardQuery();
    const getActivationCardQuery = new GetActivationCardQuery();
    const fundTransferQuery = new FundTransferQuery();
    const fundInquiryQuery = new FundInquiryQuery();
    const cardsQuery = new CardsQuery();
    return {
        getRequestCardQuery,
        getCardStatementQuery,
        getCardIssuerQuery,
        getActivationVerifyCardQuery,
        getActivationCardQuery,
        fundTransferQuery,
        fundInquiryQuery,
        cardsQuery
    }
}