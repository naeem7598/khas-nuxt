import type {IEDigitalLoanGuaranteeCheckCommit} from "~/core/domain/entities/loan/IEDigitalLoanGuaranteeCheckCommit";

export interface IEDigitalLoanGuaranteeCommit {
    loanKey: string
    checks: IEDigitalLoanGuaranteeCheckCommit
}