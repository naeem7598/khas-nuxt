import type {IEDigitalLoanGuaranteeCheck} from "~/core/domain/entities/loan/IEDigitalLoanGuaranteeCheck";
import type {IEDigitalLoanGuaranteePost} from "~/core/domain/entities/loan/IEDigitalLoanGuaranteePost";
import type {IEDigitalLoanPromissory} from "~/core/domain/entities/loan/IEDigitalLoanPromissory";

export interface IEDigitalLoanGuarantee {
    guaranteeChecks?: Array<IEDigitalLoanGuaranteeCheck>,
    guaranteePost?: IEDigitalLoanGuaranteePost,
    promissories: Array<IEDigitalLoanPromissory>
}