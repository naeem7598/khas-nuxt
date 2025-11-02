import BaseCommand from "~/core/application/commands/baseCommands";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {CardRepo} from "~/core/domain/repository/card/cardRepo";
import {inject} from "vue";

export class GetRequestCardQuery extends BaseCommand<number, IVResultObject<boolean>, null, IEResultObject<boolean>>{
    protected cardRepo: CardRepo;

    constructor() {
        super();
        this.cardRepo = inject('cardService') as CardRepo;
    }

    protected override doAction(params: null): Promise<IEResultObject<boolean> | null> {
        return this.cardRepo.getRequestCard();
    }
}