import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IVPostZipCode} from "~/core/application/viewModels/comman/IVPostZipCode.1";
import type {IEPostZipCode} from "~/core/domain/entities/security/IEPostZipCode";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {SecurityRepo} from "~/core/domain/repository/security/securityRepo";

export class ChangZipCodeCommand extends BaseCommand<IVPostZipCode, IVResultObject<boolean>, IEPostZipCode, IEResultObject<boolean>>{
    protected securityRepo: SecurityRepo;

    constructor() {
        super();
        this.securityRepo = inject("userService") as SecurityRepo;
    }
    protected override doAction(params: IEPostZipCode, token?: string): Promise<IEResultObject<boolean> | null> {
        return this.securityRepo.changZipCode(params);
    }
}