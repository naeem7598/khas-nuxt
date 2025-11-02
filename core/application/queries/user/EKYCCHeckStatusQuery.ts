import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEEKYCCHeckStatusParam} from "~/core/domain/entities/security/IEEKYCCHeckStatusParam";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEEKYCCHeckStatus} from "~/core/domain/entities/security/IEEKYCCHeckStatus";
import type {IVEKYCCHeckStatus} from "~/core/application/viewModels/user/IVEKYCCHeckStatus";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {SecurityRepo} from "~/core/domain/repository/security/securityRepo";

export class EKYCCHeckStatusQuery extends BaseQuery<any, IVResultObject<IVEKYCCHeckStatus>, IEEKYCCHeckStatusParam, IEResultObject<IEEKYCCHeckStatus>>{
    protected securityRepo: SecurityRepo;

    constructor() {
        super();
        this.securityRepo = inject("userService") as SecurityRepo;
    }

    protected override doAction(params: IEEKYCCHeckStatusParam, token?: string): Promise<IEResultObject<IEEKYCCHeckStatus> | null> {
        return this.securityRepo.EKYCCHeckStatus(params.cellNumber,params.nationalCode, params.orderId);
    }

}