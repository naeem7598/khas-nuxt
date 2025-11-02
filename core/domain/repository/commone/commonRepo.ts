import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEPostZipCode} from "~/core/domain/entities/security/IEPostZipCode";

export interface CommonRepo {
    inquiryZipCode(zipCode: string, token: string): Promise<IEResultObject<IEPostZipCode> | null>;
    generalInfo(): Promise<IEResultObject<any> | null>;

}