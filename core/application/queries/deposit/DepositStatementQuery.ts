import BaseQuery from "~/core/application/queries/baseQueries";
import type {IVDepositStatementParams} from "~/core/application/viewModels/deposit/statement/IVDepositStatementParams";
import type {IEDepositStatementParams} from "~/core/domain/entities/deposit/statment/IEDepositStatementParams";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IVResultList} from "~/core/application/viewModels/comman/IVResultList";
import type {IEDepositStatement} from "~/core/domain/entities/deposit/statment/IEDepositStatement";
import type {IVDepositStatement} from "~/core/application/viewModels/deposit/statement/IVDepositStatement";
import type {DepositRepo} from "~/core/domain/repository/deposit/depositRepo";
import {inject} from "vue";

export class DepositStatementQuery extends BaseQuery<IVDepositStatementParams, IVResultList<IVDepositStatement>, IEDepositStatementParams, IEResultList<IEDepositStatement>> {
    protected depositRepo: DepositRepo;

    constructor() {
        super();
        this.depositRepo = inject('depositService') as DepositRepo;
    }
    protected override doAction(params: IEDepositStatementParams, token?: string): Promise<IEResultList<IEDepositStatement> | null> {
        return this.depositRepo.depositStatement(params.depositNumber,params.fromDate, params.toDate);
    }
}