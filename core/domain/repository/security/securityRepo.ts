import type {IELoginParams} from "~/core/domain/entities/security/IELoginParams";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEUser} from "~/core/domain/entities/security/IEUser";
import type {IERegisterParam} from "~/core/domain/entities/security/IERegisterParam";
import type {IESetPassword} from "~/core/domain/entities/security/IESetPassword";
import type {IEEKYCRequest} from "~/core/domain/entities/security/IEEKYCRequest";
import type {IEContinueRegister} from "~/core/domain/entities/security/IEContinueRegister";
import type {IEEKYCParam} from "~/core/domain/entities/security/IEEKYCParam";
import type {IEEKYCCHeckStatus} from "~/core/domain/entities/security/IEEKYCCHeckStatus";
import type {IEPostZipCode} from "~/core/domain/entities/security/IEPostZipCode";
import type {IEValidateForgetPassword} from "~/core/domain/entities/security/IEValidateForgetPassword";

export interface SecurityRepo {
    login(params: IELoginParams, token: string): Promise<IEResultObject<IEUser> | null>;
    loginVerify(params: IELoginParams): Promise<IEResultObject<IEUser> | null>;
    registerPlus(param: IERegisterParam, token: string): Promise<IEResultObject<boolean> | null>;
    userActivation(params: IELoginParams): Promise<IEResultObject<boolean> | null>;
    registerSetPassword(params: IESetPassword): Promise<IEResultObject<IEUser> | null>;
    ekycRequest(params: IERegisterParam): Promise<IEResultObject<IEEKYCRequest> | null>;
    continueRegister(params: IEContinueRegister): Promise<IEResultObject<IEEKYCParam> | null>;
    EKYCCHeckStatus(cellNumber: string, nationalCode: string, orderId: string): Promise<IEResultObject<IEEKYCCHeckStatus> | null>;
    changZipCode(params: IEPostZipCode): Promise<IEResultObject<boolean> | null>;
    forgotPassword(cellNumber: string, nationalCode: string, token: string): Promise<IEResultObject<boolean> | null>;
    validateForgetPassword(body:IEValidateForgetPassword): Promise<IEResultObject<boolean> | null>;
    openAccount(): Promise<IEResultObject<string> | null>;
    getGovSSO(type:number): Promise<IEResultObject<any> | null>;
    getGovSSOCode(type:number,code:string): Promise<IEResultObject<any> | null>;
}