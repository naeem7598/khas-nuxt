import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IEHarimRequest} from "~/core/domain/entities/card/IEHarimRequest";
import type {IEHarimResponse} from "~/core/domain/entities/card/IEHarimResponse";
import type {IEFundTransfer} from "~/core/domain/entities/card/IEFundTransfer";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IECardActiveResult} from "~/core/domain/entities/card/IECardActiveResult";
import type {IESetHotParam} from "~/core/domain/entities/card/IESetHotParam";
import type {IEHotResult} from "~/core/domain/entities/card/IEHotResult";
import type {IECardReport} from "~/core/domain/entities/card/IECardReport";
import type {IESetRequestCard} from "~/core/domain/entities/card/IESetRequestCard";
import type {IECardIssuer} from "~/core/domain/entities/card/IECardIssuer";
import type {IECard} from "~/core/domain/entities/card/IECard";

export interface CardRepo {
    cards(): Promise<IEResultList<IECard> | null>;

    harimRequest(body: IEHarimRequest): Promise<IEResultObject<IEHarimResponse> | null>;

    fundInquiry(body: IEFundTransfer): Promise<IEResultObject<IEFundTransfer> | null>;

    fundTransfer(body: IEFundTransfer): Promise<IEResultObject<IEFundTransfer> | null>;

    activeOtpCard(cardNumber: number): Promise<IEResultObject<boolean> | null>;

    activePublicOtpCard(cardNumber: number): Promise<IEResultObject<IECardActiveResult> | null>;

    setCardHotRequest(body: IESetHotParam): Promise<IEResultObject<IEHotResult> | null>;

    setCardHot(cardNumber: IEHotResult): Promise<IEResultObject<IEHotResult> | null>;

    getCardStatement(pan: number): Promise<IEResultList<IECardReport> | null>;

    setRequestCard(body: IESetRequestCard): Promise<IEResultObject<boolean> | null>;

    deleteRequestCard(id: number): Promise<IEResultObject<boolean> | null>;

    getRequestCard(): Promise<IEResultObject<boolean> | null>;

    getActivationCard(pan: string): Promise<IEResultObject<boolean> | null>;

    getActivationVerifyCard(pan:string,otp:number): Promise<IEResultObject<any> | null>;

    getCardIssuer(pan: string): Promise<IEResultObject<IECardIssuer> | null>;
}