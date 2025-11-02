export interface IEValidateForgetPassword {
    otp: string,
    key: string,
    cellNumber: string,
    nationalCode: string,
    valid: boolean
}