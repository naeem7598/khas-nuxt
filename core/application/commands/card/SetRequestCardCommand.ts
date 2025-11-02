import BaseCommand from "~/core/application/commands/baseCommands";
import type {IESetRequestCard} from "~/core/domain/entities/card/IESetRequestCard";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVSetRequestCard} from "~/core/application/viewModels/crad/IVSetRequestCard";
import type {CardRepo} from "~/core/domain/repository/card/cardRepo";
import {inject} from "vue";

export class SetRequestCardCommand extends BaseCommand<IVSetRequestCard, IVResultObject<boolean>, IESetRequestCard, IEResultObject<boolean>>{
    protected cardRepo: CardRepo;

    constructor() {
        super();
        this.cardRepo = inject('cardService') as CardRepo;
    }

    protected override doAction(params: IESetRequestCard): Promise<IEResultObject<boolean> | null> {
        return this.cardRepo.setRequestCard(params);
    }
}