import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEActivationVerifyCardParam} from "~/core/domain/entities/card/IEActivationVerifyCardParam";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IVActivationVerifyCardParam} from "~/core/application/viewModels/crad/IVActivationVerifyCardParam";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {CardRepo} from "~/core/domain/repository/card/cardRepo";
import {inject} from "vue";

export class GetActivationVerifyCardQuery extends BaseQuery<IVActivationVerifyCardParam, IVResultObject<any>, IEActivationVerifyCardParam, IEResultObject<any>> {
    protected cardRepo: CardRepo;

    constructor() {
        super();
        this.cardRepo = inject('cardService') as CardRepo;
    }

    protected override doAction(params: IEActivationVerifyCardParam): Promise<IEResultObject<any> | null> {
        return this.cardRepo.getActivationVerifyCard(params.pan, params.otp);
    }
}