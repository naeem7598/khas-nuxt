import type {IEDigitalLoanStep} from "~/core/domain/entities/loan/IEDigitalLoanStep";
import type {IEDigitalLoanFile} from "~/core/domain/entities/loan/IEDigitalLoanFile";
import type {IEDigitalLoanGuarantee} from "~/core/domain/entities/loan/IEDigitalLoanGuarantee";
import type {IESignatories} from "~/core/domain/entities/loan/IESignatories";

export interface IEDigitalLoan {
    key: string,
    nationalCode: string
    amount: number,
    date: string,
    loanType: string,
    agreement: string,
    status: number,
    statusText: string,
    lastSignedDoc: string,
    steps: Array<IEDigitalLoanStep>,
    requiredFiles: Array<IEDigitalLoanFile>,
    uploadedFiles: Array<IEDigitalLoanFile>,
    step: number,
    stepText: string,
    isCommitStepBussinessPlan: boolean,
    isCommitStepDigitContractSign: boolean,
    isStepDigitContractSign: boolean,
    isStepBussinessPlan: boolean,
    isStepFileUpload: boolean,
    isPendingFileUpload: boolean,
    isCommitStepFileUpload: boolean,
    signators: Array<IESignatories>,
    isStepGuarantees: boolean,
    isPendingStepGuarantees: boolean,
    isCommitStepGuarantees: boolean
    guarantees: IEDigitalLoanGuarantee,
    branchAddress:string,
    branchCode:string,
}