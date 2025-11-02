export interface IESignResponse {
    reason: string,
    title: string,
    doc: string,
    redirectUrl: string
    reference: string,
    transactionCode: string,
    signedDoc: string,
    signedDocLink: string,
    status: number,
    statusText: string,
    esignUrl: string,
    nationalCode: string
}