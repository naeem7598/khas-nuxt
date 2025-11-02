import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IECardReport} from "~/core/domain/entities/card/IECardReport";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVCardReport} from "~/core/application/viewModels/crad/IVCardReport";
import type {CardRepo} from "~/core/domain/repository/card/cardRepo";
import {inject} from "vue";

export class GetCardStatementQuery extends BaseQuery<number, IVResultObject<IVCardReport>, number, IEResultList<IECardReport>> {
    protected cardRepo: CardRepo;

    constructor() {
        super();
        this.cardRepo = inject('cardService') as CardRepo;
    }

    protected override doAction(pan: number): Promise<IEResultList<IECardReport> | null> {
        return this.cardRepo.getCardStatement(pan);
    }
}