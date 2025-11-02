import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {CardRepo} from "~/core/domain/repository/card/cardRepo";
import {inject} from "vue";

export class DeleteRequestCardCommand extends BaseCommand<number, IVResultObject<boolean>, number, IEResultObject<boolean>>{
    protected cardRepo: CardRepo;

    constructor() {
        super();
        this.cardRepo = inject('cardService') as CardRepo;
    }

    protected override doAction(id: number, token?: string): Promise<IEResultObject<boolean> | null> {
        return this.cardRepo.deleteRequestCard(id);
    }
}