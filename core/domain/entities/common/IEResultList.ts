import type {ServerError} from "~/core/domain/entities/common/IEResultObject";

export interface IEResultList<T> {
    Result:Array<T>,
    serverErrors:Array<ServerError>
}