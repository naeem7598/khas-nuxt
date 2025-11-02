import type {ServerError} from "./IVResultObject";

export interface IVResultList<T> {
    Result:Array<T>,
    serverErrors:Array<ServerError>
}