import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEHotResult} from "~/core/domain/entities/card/IEHotResult";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVHotResult} from "~/core/application/viewModels/crad/IVHotResult";
import type {CardRepo} from "~/core/domain/repository/card/cardRepo";
import {inject} from "vue";

export class SetCardHotCommand extends BaseCommand<IVHotResult, IVResultObject<IVHotResult>, IEHotResult, IEResultObject<IEHotResult>> {
    protected cardRepo: CardRepo;

    constructor() {
        super();
        this.cardRepo = inject('cardService') as CardRepo;
    }

    protected override doAction(params: IEHotResult): Promise<IEResultObject<IEHotResult> | null> {
        return this.cardRepo.setCardHot(params);
    }
}