import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEUser} from "~/core/domain/entities/security/IEUser";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVUser} from "~/core/application/viewModels/user/IVUser";
import type {IESetPassword} from "~/core/domain/entities/security/IESetPassword";
import type {IVSetPassword} from "~/core/application/viewModels/user/IVSetPassword";
import type {SecurityRepo} from "~/core/domain/repository/security/securityRepo";

export class RegisterSetPasswordCommand extends BaseCommand<IVSetPassword, IVResultObject<IVUser>, IESetPassword, IEResultObject<IEUser>> {
    protected securityRepo: SecurityRepo;

    constructor() {
        super();
        this.securityRepo = inject("userService") as SecurityRepo;
    }

    protected override doAction(params: IESetPassword): Promise<IEResultObject<IEUser> | null> {
        return this.securityRepo.registerSetPassword(params);
    }
}