import BaseCommand from "~/core/application/commands/baseCommands";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IECardActiveResult} from "~/core/domain/entities/card/IECardActiveResult";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVCardActiveResult} from "~/core/application/viewModels/crad/IVCardActiveResult";
import type {CardRepo} from "~/core/domain/repository/card/cardRepo";
import {inject} from "vue";

export class ActivePublicOtpCardCommand extends BaseCommand<number, IVResultObject<IVCardActiveResult>, number, IEResultObject<IECardActiveResult>> {
    protected cardRepo: CardRepo;

    constructor() {
        super();
        this.cardRepo = inject('cardService') as CardRepo;
    }

    protected override doAction(cardNumber: number): Promise<IEResultObject<IECardActiveResult> | null> {
        return this.cardRepo.activePublicOtpCard(cardNumber);
    }
}