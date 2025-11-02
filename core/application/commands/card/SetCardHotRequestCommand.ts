import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEHotResult} from "~/core/domain/entities/card/IEHotResult";
import type {IESetHotParam} from "~/core/domain/entities/card/IESetHotParam";
import type {IVSetHotParam} from "~/core/application/viewModels/crad/IVSetHotParam";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVHotResult} from "~/core/application/viewModels/crad/IVHotResult";
import type {CardRepo} from "~/core/domain/repository/card/cardRepo";
import {inject} from "vue";

export class SetCardHotRequestCommand extends BaseCommand<IVSetHotParam, IVResultObject<IVHotResult>, IESetHotParam, IEResultObject<IEHotResult>>{
    protected cardRepo: CardRepo;

    constructor() {
        super();
        this.cardRepo = inject('cardService') as CardRepo;
    }

    protected override doAction(params: IESetHotParam): Promise<IEResultObject<IEHotResult> | null> {
        return this.cardRepo.setCardHotRequest(params);
    }
}