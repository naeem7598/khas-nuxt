import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IEValidateForgetPassword} from "~/core/domain/entities/security/IEValidateForgetPassword";
import type {IVValidateForgetPassword} from "~/core/application/viewModels/user/IVValidateForgetPassword";
import type {SecurityRepo} from "~/core/domain/repository/security/securityRepo";

export class ValidateForgetPasswordQuery extends BaseQuery<IVValidateForgetPassword, IVResultObject<boolean>, IEValidateForgetPassword, IEResultObject<boolean>>{
    protected securityRepo: SecurityRepo;

    constructor() {
        super();
        this.securityRepo = inject("userService") as SecurityRepo;
    }

    protected override doAction(params: IEValidateForgetPassword, token?: string): Promise<IEResultObject<boolean> | null> {
        return this.securityRepo.validateForgetPassword(params);
    }
}