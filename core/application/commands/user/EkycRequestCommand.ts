import BaseCommand from "~/core/application/commands/baseCommands";
import type {IERegisterParam} from "~/core/domain/entities/security/IERegisterParam";
import type {IVRegisterParams} from "~/core/application/viewModels/user/IVRegisterParams";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEEKYCRequest} from "~/core/domain/entities/security/IEEKYCRequest";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVEKYCRequest} from "~/core/application/viewModels/user/IVEKYCRequest";
import type {SecurityRepo} from "~/core/domain/repository/security/securityRepo";

export class EkycRequestCommand extends BaseCommand<IVRegisterParams, IVResultObject<IVEKYCRequest>, IERegisterParam, IEResultObject<IEEKYCRequest>>{
    protected securityRepo: SecurityRepo;

    constructor() {
        super();
        this.securityRepo = inject("userService") as SecurityRepo;
    }

    protected override doAction(params: IERegisterParam, token?: string): Promise<IEResultObject<IEEKYCRequest> | null> {
        return this.securityRepo.ekycRequest(params);
    }
}