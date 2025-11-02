import BaseQuery from "~/core/application/queries/baseQueries";
import type {IVLoginParams} from "~/core/application/viewModels/user/IVLoginParams";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVUser} from "~/core/application/viewModels/user/IVUser";
import type {IELoginParams} from "~/core/domain/entities/security/IELoginParams";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEUser} from "~/core/domain/entities/security/IEUser";
import type {SecurityRepo} from "~/core/domain/repository/security/securityRepo";
import type {LocalStorageRepo} from "~/core/domain/repository/tools/LocalStorageRepo";

export class LoginVerifyQuery extends BaseQuery<IVLoginParams, IVResultObject<IVUser>, IELoginParams, IEResultObject<IEUser>> {
    protected loginRepo : SecurityRepo;
    protected localStorage: LocalStorageRepo;
    constructor() {
        super();
        this.loginRepo = inject("userService") as SecurityRepo;
        this.localStorage = inject('localStorage') as LocalStorageRepo;
    }
    protected override doAction(params: IELoginParams): Promise<IEResultObject<IEUser> | null> {
        return this.loginRepo.loginVerify(params)
    }
    protected override mapResponse(input: IEResultObject<IEUser>): IVResultObject<IVUser> {
        const res = super.mapResponse(input);
        if (res.Result) {
            const auth = useAuthStore();
            auth.setToken(res.Result.token);
            this.localStorage.add('user', res.Result);
        }
        return res;
    }
}