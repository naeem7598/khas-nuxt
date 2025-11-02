import BaseQuery from "~/core/application/queries/baseQueries";
import type {IVFundTransfer} from "~/core/application/viewModels/crad/IVFundTransfer";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IEFundTransfer} from "~/core/domain/entities/card/IEFundTransfer";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {CardRepo} from "~/core/domain/repository/card/cardRepo";
import {inject} from "vue";

export class FundTransferQuery extends BaseQuery<IVFundTransfer, IVResultObject<IVFundTransfer>, IEFundTransfer, IEResultObject<IEFundTransfer>>{
    protected cardRepo: CardRepo;

    constructor() {
        super();
        this.cardRepo = inject('cardService') as CardRepo;
    }

    protected override doAction(params: IEFundTransfer): Promise<IEResultObject<IEFundTransfer> | null> {
        return this.cardRepo.fundTransfer(params);
    }
}