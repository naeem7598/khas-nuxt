import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEContinueRegister} from "~/core/domain/entities/security/IEContinueRegister";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEEKYCParam} from "~/core/domain/entities/security/IEEKYCParam";
import type {IVContinueRegister} from "~/core/application/viewModels/user/IVContinueRegister";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVEKYCParam} from "~/core/application/viewModels/user/IVEKYCParam";
import type {SecurityRepo} from "~/core/domain/repository/security/securityRepo";

export class ContinueRegisterCommand extends BaseCommand<IVContinueRegister, IVResultObject<IVEKYCParam>, IEContinueRegister, IEResultObject<IEEKYCParam>> {
    protected securityRepo: SecurityRepo;

    constructor() {
        super();
        this.securityRepo = inject("userService") as SecurityRepo;
    }

    protected override doAction(params: IEContinueRegister): Promise<IEResultObject<IEEKYCParam> | null> {
        return this.securityRepo.continueRegister(params);
    }
}