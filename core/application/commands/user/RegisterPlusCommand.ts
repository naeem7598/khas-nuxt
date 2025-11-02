import BaseCommand from "~/core/application/commands/baseCommands";
import type {IERegisterParam} from "~/core/domain/entities/security/IERegisterParam";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {SecurityRepo} from "~/core/domain/repository/security/securityRepo";
import type {LocalStorageRepo} from "~/core/domain/repository/tools/LocalStorageRepo";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVRegisterParams} from "~/core/application/viewModels/user/IVRegisterParams";

export class RegisterPlusCommand extends BaseCommand<IVRegisterParams, IVResultObject<boolean>, IERegisterParam, IEResultObject<boolean>>{
    protected securityRepo : SecurityRepo;
    protected localStorage: LocalStorageRepo;
    constructor() {
        super();
        this.securityRepo = inject("userService") as SecurityRepo;
        this.localStorage = inject('localStorage') as LocalStorageRepo;
    }

    protected override doAction(params: IERegisterParam, token: string): Promise<IEResultObject<boolean> | null> {
        return this.securityRepo.registerPlus(params, token);
    }
}