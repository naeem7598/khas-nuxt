import BaseRepository from "~/infrastructure/server/defaultServer/base/BaseRepository";
import type {CardRepo} from "~/core/domain/repository/card/cardRepo";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IECardActiveResult} from "~/core/domain/entities/card/IECardActiveResult";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IEFundTransfer} from "~/core/domain/entities/card/IEFundTransfer";
import type {IECardIssuer} from "~/core/domain/entities/card/IECardIssuer";
import type {IECardReport} from "~/core/domain/entities/card/IECardReport";
import type {IEHarimRequest} from "~/core/domain/entities/card/IEHarimRequest";
import type {IEHarimResponse} from "~/core/domain/entities/card/IEHarimResponse";
import type {IEHotResult} from "~/core/domain/entities/card/IEHotResult";
import type {IESetHotParam} from "~/core/domain/entities/card/IESetHotParam";
import type {IESetRequestCard} from "~/core/domain/entities/card/IESetRequestCard";
import type {IECard} from "~/core/domain/entities/card/IECard";

export class CardService extends BaseRepository implements CardRepo {
    constructor() {
        super(useRuntimeConfig().public.baseUrl, '');
    }

    cards(): Promise<IEResultList<IECard> | null> {
        return this.http.get('core/cards');
    }

    harimRequest(body: IEHarimRequest): Promise<IEResultObject<IEHarimResponse> | null> {
        return this.http.post('payment/harimRequest', body);
    }

    fundInquiry(body: IEFundTransfer): Promise<IEResultObject<IEFundTransfer> | null> {
        return this.http.post('payment/fund/inquery', body);
    }

    fundTransfer(body: IEFundTransfer): Promise<IEResultObject<IEFundTransfer> | null> {
        return this.http.post('/payment/fund/transfer', body);
    }

    activeOtpCard(cardNumber: number): Promise<IEResultObject<boolean> | null> {
        return this.http.get(`core/cards/activateOTP/${cardNumber}`);
    }

    activePublicOtpCard(cardNumber: number): Promise<IEResultObject<IECardActiveResult> | null> {
        return this.http.get(`core/cards/public/activateOTP/${cardNumber}`);
    }

    setCardHotRequest(body: IESetHotParam): Promise<IEResultObject<IEHotResult> | null> {
        return this.http.post('core/cards/hot/request', body);
    }

    setCardHot(body: IEHotResult): Promise<IEResultObject<IEHotResult> | null> {
        return this.http.post('core/cards/hot', body);
    }

    getCardStatement(pan: number): Promise<IEResultList<IECardReport> | null> {
        return this.http.get(`core/cards/transactions/${pan}`);
    }

    setRequestCard(body: IESetRequestCard): Promise<IEResultObject<boolean> | null> {
        return this.http.post(`core/cards/request/set`, body);
    }

    deleteRequestCard(id: number): Promise<IEResultObject<boolean> | null> {
        return this.http.get(`/core/cards/request/delete/${id}`);
    }

    getRequestCard(): Promise<IEResultObject<boolean> | null> {
        return this.http.get('/core/cards/request/get');
    }

    getActivationCard(pan: string): Promise<IEResultObject<boolean> | null> {
        return this.http.get(`/core/cards/request/activation/${pan}`);
    }

    getActivationVerifyCard(pan: string, otp: number): Promise<IEResultObject<any> | null> {
        return this.http.get(`/core/cards/request/activationVerify/${pan}/${otp}`);
    }

    getCardIssuer(pan: string): Promise<IEResultObject<IECardIssuer> | null> {
        return this.http.get('core/deposits');
    }


}