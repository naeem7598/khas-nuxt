import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEHarimRequest} from "~/core/domain/entities/card/IEHarimRequest";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEHarimResponse} from "~/core/domain/entities/card/IEHarimResponse";
import type {IVHarimRequest} from "~/core/application/viewModels/crad/IVHarimRequest";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVHarimResponse} from "~/core/application/viewModels/crad/IVHarimResponse";
import type {CardRepo} from "~/core/domain/repository/card/cardRepo";
import {inject} from "vue";

export class HarimRequestCommand extends BaseCommand<IVHarimRequest, IVResultObject<IVHarimResponse>, IEHarimRequest, IEResultObject<IEHarimResponse>>{
    protected cardRepo: CardRepo;

    constructor() {
        super();
        this.cardRepo = inject('cardService') as CardRepo;
    }

    protected override doAction(params: IEHarimRequest): Promise<IEResultObject<IEHarimResponse> | null> {
        return this.cardRepo.harimRequest(params);
    }
}