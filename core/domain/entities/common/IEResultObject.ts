export interface IEResultObject<T> {
    Result:T,
    serverErrors:Array<ServerError>
}

export interface ServerError {
    hint: string;
    type: number;
    stackTrace: string;
    lineNumber: string;
    fileName: string;
    reasonName: string;
}