import BaseQuery from "~/core/application/queries/baseQueries";
import type {SecurityRepo} from "~/core/domain/repository/security/securityRepo";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IELoginParams} from "~/core/domain/entities/security/IELoginParams";
import type {IVLoginParams} from "~/core/application/viewModels/user/IVLoginParams";

export class UserActivationQuery extends BaseQuery<IVLoginParams, IVResultObject<boolean>, IELoginParams, IEResultObject<boolean>>{
    protected securityRepo : SecurityRepo;
    constructor() {
        super();
        this.securityRepo = inject("userService") as SecurityRepo;
    }

    protected override doAction(params: IELoginParams): Promise<IEResultObject<boolean> | null> {
        return this.securityRepo.userActivation(params)
    }
}