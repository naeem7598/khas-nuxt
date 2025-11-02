export interface IECardIssuer {
    id: number,
    name: string,
    ibans: Array<string>,
    ibansText: string,
    inService: boolean,
    bankEnum: string,
    logoPath: string
}