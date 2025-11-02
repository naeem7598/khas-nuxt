import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {CardRepo} from "~/core/domain/repository/card/cardRepo";
import {inject} from "vue";

export class GetActivationCardQuery extends BaseQuery<string, IVResultObject<boolean>, string, IEResultObject<boolean>> {
    protected cardRepo: CardRepo;

    constructor() {
        super();
        this.cardRepo = inject('cardService') as CardRepo;
    }

    protected override doAction(pan: string, token?: string): Promise<IEResultObject<boolean> | null> {
        return this.cardRepo.getActivationCard(pan);
    }
}