export interface IEDigitalLoanGuaranteeCheckCommit {
    id: number,
    nationalCodeIssuer: string,
    bankCheque: number,
    bankBranchCheque: string,
    bankBranchCodeCheque: string,
    issueDate : string,
    numberCheck: string,
    file: File,
    fileExtention: string
}