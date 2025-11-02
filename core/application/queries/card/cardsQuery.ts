import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IVResultList} from "~/core/application/viewModels/comman/IVResultList";
import type {IECard} from "~/core/domain/entities/card/IECard";
import type {IVCard} from "~/core/application/viewModels/crad/IVCard";
import {inject} from "vue";
import type {CardRepo} from "~/core/domain/repository/card/cardRepo";

export class CardsQuery extends BaseQuery<null, IVResultList<IVCard>, null, IEResultList<IECard>> {
    protected cardRepo: CardRepo;

    constructor() {
        super();
        this.cardRepo = inject('cardService') as CardRepo;
    }

    protected override doAction(params: null): Promise<IEResultList<IECard> | null> {
        return this.cardRepo.cards();
    }
}