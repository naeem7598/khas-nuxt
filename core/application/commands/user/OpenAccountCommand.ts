import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {SecurityRepo} from "~/core/domain/repository/security/securityRepo";

export class OpenAccountCommand extends BaseCommand<null, IVResultObject<string>, null, IEResultObject<string>>{
    protected securityRepo: SecurityRepo;

    constructor() {
        super();
        this.securityRepo = inject("userService") as SecurityRepo;
    }
}