import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IECardIssuer} from "~/core/domain/entities/card/IECardIssuer";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVCardIssuer} from "~/core/application/viewModels/crad/IVCardIssuer";
import type {CardRepo} from "~/core/domain/repository/card/cardRepo";
import {inject} from "vue";

export class GetCardIssuerQuery extends BaseQuery<string, IVResultObject<IVCardIssuer>, string, IEResultObject<IECardIssuer>> {
    protected cardRepo: CardRepo;

    constructor() {
        super();
        this.cardRepo = inject('cardService') as CardRepo;
    }

    protected override doAction(pan: string): Promise<IEResultObject<IECardIssuer> | null> {
        return this.cardRepo.getCardIssuer(pan);
    }
}