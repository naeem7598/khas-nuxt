import BaseRepository from "~/infrastructure/server/defaultServer/base/BaseRepository";
import type {CommonRepo} from "~/core/domain/repository/commone/commonRepo";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEPostZipCode} from "~/core/domain/entities/security/IEPostZipCode";

export class CommonService extends BaseRepository implements CommonRepo {
    constructor() {
        super(useRuntimeConfig().public.localBaseUrl, 'core');
    }
    inquiryZipCode(zipCode: string, token: string): Promise<IEResultObject<IEPostZipCode> | null> {
        this.http.setRCaptcha(token);
        return this.http.get(`/inquiry/post/${zipCode}`);
    }

    generalInfo(): Promise<IEResultObject<any> | null> {
        return this.http.get('common/generalInfo');
    }
}