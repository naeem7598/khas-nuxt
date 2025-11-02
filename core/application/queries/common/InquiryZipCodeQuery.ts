import BaseQuery from "~/core/application/queries/baseQueries";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEPostZipCode} from "~/core/domain/entities/security/IEPostZipCode";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {IVPostZipCode} from "~/core/application/viewModels/comman/IVPostZipCode";

export class InquiryZipCodeQuery extends BaseQuery<string, IVResultObject<IVPostZipCode>, string, IEResultObject<IEPostZipCode>>{

}