import BaseRepository from "~/infrastructure/server/defaultServer/base/BaseRepository";
import type {LoanRepo} from "~/core/domain/repository/loan/loanRepo";
import type {IEAddPromissory} from "~/core/domain/entities/loan/IEAddPromissory";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEFacilityDetail} from "~/core/domain/entities/loan/IEFacilityDetail";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IEChequeIssuer} from "~/core/domain/entities/loan/IEChequeIssuer";
import type {IEDigitalLoan} from "~/core/domain/entities/loan/IEDigitalLoan";
import type {IEGuarantee} from "~/core/domain/entities/loan/IEGuarantee";
import type {IEDigitalLoanGuaranteeCommit} from "~/core/domain/entities/loan/IEDigitalLoanGuaranteeCommit";
import type {IELoan} from "~/core/domain/entities/loan/IELoan";
import type {IELoanList} from "~/core/domain/entities/loan/IELoanList";
import type {IEPayInstallment} from "~/core/domain/entities/loan/IEPayInstallment";
import type {IESetChequeIssuer} from "~/core/domain/entities/loan/IESetChequeIssuer";
import type {IESignRequestParam} from "~/core/domain/entities/loan/IESignRequestParam";
import type {IESignResponse} from "~/core/domain/entities/loan/IESignResponse";

export class LoanService extends BaseRepository implements LoanRepo {
    constructor() {
        super(useRuntimeConfig().public.baseUrl, 'core');
    }

    loans(): Promise<IEResultList<IELoan> | null> {
        return this.http.get('loans');
    }

    facilityDetails(loanNumber: string): Promise<IEResultList<IEFacilityDetail> | null> {
        return this.http.get(`loans/${loanNumber}`);
    }

    loansList(loanNumber: string): Promise<IEResultList<IELoanList> | null> {
        return this.http.get(`loan/${loanNumber}`);
    }

    payLoan(body: IEPayInstallment): Promise<IEResultObject<any> | null> {
        return this.http.post('loan/pay', body);
    }

    guarantee(): Promise<IEResultObject<IEGuarantee> | null> {
        return this.http.get('loan/guaranties');
    }

    getCurrentLoan(): Promise<IEResultList<IEDigitalLoan> | null> {
        return this.http.get('loans/current');
    }

    getCurrentGuaranties(): Promise<IEResultList<IEDigitalLoan> | null> {
        return this.http.get('loans/currentGuaranties');
    }

    signRequest(body: IESignRequestParam): Promise<IEResultObject<IESignResponse> | null> {
        return this.http.post('loan/sign/request', body);
    }

    regSignRequest(): Promise<IEResultObject<string> | null> {
        return this.http.get('loan/sign/register/request');
    }

    uploadFile(body: FormData): Promise<IEResultObject<boolean> | null> {
        return this.http.postFormData('core/loans/current/uploadFile', body);
    }

    deleteFile(nationalCode: string, loanKey: string, fileKey: string): Promise<IEResultObject<boolean> | null> {
        return this.http.get(`core/loans/current/deleteFile/${nationalCode}/${loanKey}/${fileKey}`);

    }

    confirmUpload(nationalCode: string, loanKey: string, step: number): Promise<IEResultObject<boolean> | null> {
        return this.http.get(`core/loans/current/uploadFile/confirm/${nationalCode}/${loanKey}/${step}`);
    }

    guaranteeCommit(body: IEDigitalLoanGuaranteeCommit): Promise<IEResultObject<boolean> | null> {
        return this.http.post('core/loans/GuaranteeCommit', body);
    }

    getChequeIssuers(loanKey: string): Promise<IEResultList<IEChequeIssuer> | null> {
        return this.http.get(`core/loans/getChequeIssuers/${loanKey}`);
    }

    setChequeIssuers(body: IESetChequeIssuer): Promise<IEResultList<IEChequeIssuer> | null> {
        return this.http.post('core/loans/setChequeIssuers', body);
    }

    guaranteeDelete(loanKey: string, id: number): Promise<IEResultObject<boolean> | null> {
        return this.http.get(`/core/loans/GuaranteeDelete/${loanKey}/${id}`);
    }

    guaranteeConfirm(loanKey: string): Promise<IEResultObject<boolean> | null> {
        return this.http.get(`/core/loans/GuaranteeConfirm/${loanKey}`);
    }

    addPromissory(body: IEAddPromissory): Promise<IEResultObject<any> | null> {
        return this.http.post('/core/loans/addPromissory', body);
    }

    deletePromissory(loanKey: string, id: number): Promise<IEResultObject<boolean> | null> {
        return this.http.get(`/core/loans/deletePromissory/${loanKey}/${id}`);
    }


}