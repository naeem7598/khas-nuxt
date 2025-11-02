import {LoansQuery} from "~/core/application/queries/loans/LoansQuery";
import {LoansListQuery} from "~/core/application/queries/loans/LoansListQuery";
import {FacilityDetailsQuery} from "~/core/application/queries/loans/FacilityDetailsQuery";
import {GuaranteeQuery} from "~/core/application/queries/loans/guarantee/GuaranteeQuery";
import {CurrentLoanQuery} from "~/core/application/queries/loans/guarantee/CurrentLoanQuery";
import {CurrentGuarantiesQuery} from "~/core/application/queries/loans/guarantee/CurrentGuarantiesQuery";
import {ConfirmUploadQuery} from "~/core/application/queries/loans/upload/ConfirmUploadQuery";
import {GuaranteeConfirmQuery} from "~/core/application/queries/loans/guarantee/GuaranteeConfirmQuery";
import {GetChequeIssuersQuery} from "~/core/application/queries/loans/guarantee/GetChequeIssuersQuery";

export default function () {
    const loansQuery = new LoansQuery();
    const loansListQuery = new LoansListQuery();
    const facilityDetailsQuery = new FacilityDetailsQuery();
    const guaranteeQuery = new GuaranteeQuery();
    const currentLoanQuery = new CurrentLoanQuery();
    const currentGuarantiesQuery = new CurrentGuarantiesQuery();
    const confirmUploadQuery = new ConfirmUploadQuery();
    const guaranteeConfirmQuery = new GuaranteeConfirmQuery();
    const getChequeIssuersQuery = new GetChequeIssuersQuery();

    return {
        loansQuery,
        loansListQuery,
        facilityDetailsQuery,
        guaranteeQuery,
        currentLoanQuery,
        currentGuarantiesQuery,
        confirmUploadQuery,
        guaranteeConfirmQuery,
        getChequeIssuersQuery
    }
}