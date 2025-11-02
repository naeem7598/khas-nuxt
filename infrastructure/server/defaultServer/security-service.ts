import BaseRepository from "~/infrastructure/server/defaultServer/base/BaseRepository";
import type {SecurityRepo} from "~/core/domain/repository/security/securityRepo";
import type {IELoginParams} from "~/core/domain/entities/security/IELoginParams";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEUser} from "~/core/domain/entities/security/IEUser";
import type {IEEKYCCHeckStatus} from "~/core/domain/entities/security/IEEKYCCHeckStatus";
import type {IEPostZipCode} from "~/core/domain/entities/security/IEPostZipCode";
import type {IEContinueRegister} from "~/core/domain/entities/security/IEContinueRegister";
import type {IEEKYCParam} from "~/core/domain/entities/security/IEEKYCParam";
import type {IERegisterParam} from "~/core/domain/entities/security/IERegisterParam";
import type {IEEKYCRequest} from "~/core/domain/entities/security/IEEKYCRequest";
import type {IESetPassword} from "~/core/domain/entities/security/IESetPassword";
import type {IEValidateForgetPassword} from "~/core/domain/entities/security/IEValidateForgetPassword";

export class SecurityService extends BaseRepository implements SecurityRepo {
    constructor() {
        super(useRuntimeConfig().public.isFakeServer ? useRuntimeConfig().public.localBaseUrl : useRuntimeConfig().public.baseUrl, '');
    }

    login(params: IELoginParams, token: string): Promise<IEResultObject<IEUser> | null> {
        this.http.setRCaptcha(token);
        return this.http.post('security/token/neo/login', params);
    }

    loginVerify(params: IELoginParams): Promise<IEResultObject<IEUser> | null> {
        return this.http.post('security/token/neo/login/verify', params);
    }

    registerPlus(param: IERegisterParam, token: string): Promise<IEResultObject<boolean> | null> {
        if (param.nationalCodeSerial === '')
            param.nationalCodeSerial = '-';
        this.http.setRCaptcha(token);
        return this.http.get(`security/user/register/plus/${param.cellNumber}/${param.nationalCode}/${param.nationalCodeSerial}`);
    }

    userActivation(params: IELoginParams): Promise<IEResultObject<boolean> | null> {
        return this.http.post('/security/user/neo/activation', params);
    }

    registerSetPassword(params: IESetPassword): Promise<IEResultObject<IEUser> | null> {
        return this.http.post('/security/user/register/neo/setPassword', params);
    }

    ekycRequest(params: IERegisterParam): Promise<IEResultObject<IEEKYCRequest> | null> {
        return this.http.post('/security/token/ekyc', params);
    }

    continueRegister(params: IEContinueRegister): Promise<IEResultObject<IEEKYCParam> | null> {
        return this.http.post('/security/user/register/plus/continue', params);
    }

    EKYCCHeckStatus(cellNumber: string, nationalCode: string, orderId: string): Promise<IEResultObject<IEEKYCCHeckStatus> | null> {
        return this.http.get(`/security/user/register/plus/checkEKYCStatus/${cellNumber}/${nationalCode}/${orderId}`);
    }
    
    forgotPassword(cellNumber: string, nationalCode: string, token: string): Promise<IEResultObject<boolean> | null> {
        return this.http.get(`/security/user/forgetPassword/${cellNumber}/${nationalCode}`);
    }

    changZipCode(params: IEPostZipCode): Promise<IEResultObject<boolean> | null> {
        return this.http.post('security/user/changeZipCode', params);
    }

    validateForgetPassword(body: IEValidateForgetPassword): Promise<IEResultObject<boolean> | null> {
        return this.http.post('/security/user/validateForgetPassword', body);
    }

    openAccount(): Promise<IEResultObject<string> | null> {
        return this.http.get('security/user/openAccount');
    }

    getGovSSO(type: number): Promise<IEResultObject<any> | null> {
        return this.http.get(`security/token/govssopath/${type}`);

    }

    getGovSSOCode(type: number, code: string): Promise<IEResultObject<any> | null> {
        return this.http.get(`security/token/govsso/${type}/${code}`);
    }


}
