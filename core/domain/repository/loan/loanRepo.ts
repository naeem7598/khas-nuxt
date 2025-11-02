import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IELoan} from "~/core/domain/entities/loan/IELoan";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEFacilityDetail} from "~/core/domain/entities/loan/IEFacilityDetail";
import type {IELoanList} from "~/core/domain/entities/loan/IELoanList";
import type {IEPayInstallment} from "~/core/domain/entities/loan/IEPayInstallment";
import type {IEGuarantee} from "~/core/domain/entities/loan/IEGuarantee";
import type {IEDigitalLoan} from "~/core/domain/entities/loan/IEDigitalLoan";
import type {IESignRequestParam} from "~/core/domain/entities/loan/IESignRequestParam";
import type {IESignResponse} from "~/core/domain/entities/loan/IESignResponse";
import type {IEDigitalLoanGuaranteeCommit} from "~/core/domain/entities/loan/IEDigitalLoanGuaranteeCommit";
import type {IEChequeIssuer} from "~/core/domain/entities/loan/IEChequeIssuer";
import type {IESetChequeIssuer} from "~/core/domain/entities/loan/IESetChequeIssuer";
import type {IEAddPromissory} from "~/core/domain/entities/loan/IEAddPromissory";

export interface LoanRepo {
    loans(): Promise<IEResultList<IELoan> | null>;
    facilityDetails(loanNumber: string): Promise<IEResultList<IEFacilityDetail> | null>;
    loansList(loanNumber: string): Promise<IEResultList<IELoanList> | null>;
    payLoan(body:IEPayInstallment): Promise<IEResultObject<any> | null>;
    guarantee(): Promise<IEResultObject<IEGuarantee> | null>;
    getCurrentLoan(): Promise<IEResultList<IEDigitalLoan> | null>;
    getCurrentGuaranties(): Promise<IEResultList<IEDigitalLoan> | null>;
    signRequest(body:IESignRequestParam): Promise<IEResultObject<IESignResponse> | null>;
    regSignRequest(): Promise<IEResultObject<string> | null>;
    uploadFile(body:FormData): Promise<IEResultObject<boolean> | null>;
    deleteFile(nationalCode: string, loanKey: string, fileKey: string): Promise<IEResultObject<boolean> | null>;
    confirmUpload(nationalCode: string, loanKey: string, step: number): Promise<IEResultObject<boolean> | null>;
    guaranteeCommit(body:IEDigitalLoanGuaranteeCommit): Promise<IEResultObject<boolean> | null>;
    getChequeIssuers(loanKey: string): Promise<IEResultList<IEChequeIssuer> | null>;
    setChequeIssuers(body:IESetChequeIssuer): Promise<IEResultList<IEChequeIssuer> | null>;
    guaranteeDelete(loanKey: string,id:number): Promise<IEResultObject<boolean> | null>;
    guaranteeConfirm(loanKey: string): Promise<IEResultObject<boolean> | null>;
    addPromissory(body:IEAddPromissory): Promise<IEResultObject<any> | null>;
    deletePromissory(loanKey: string,id:number): Promise<IEResultObject<boolean> | null>;

}