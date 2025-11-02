export interface IBaseRequest <UserInput = any , UserOutput = any > {
    execute(input: UserInput): Promise<UserOutput | null>;
}
export class BaseRequest<UserInput,UserOutput,ServerParams,ServerResponse> implements IBaseRequest<UserInput,UserOutput> {
    constructor() {
    }
    execute(input: UserInput , isLoading:boolean = false): Promise<UserOutput | null> {
        throw new Error('Method not implemented');
    }

    protected validate(input: UserInput): boolean {
        return !!input;
    }
    protected mapUserInput(input: UserInput): ServerParams {
        return input as unknown as ServerParams
    }

    protected mapResponse(input: ServerResponse): UserOutput {
        return input as unknown as UserOutput
    }

    protected doAction(params: ServerParams,token?:string): Promise<ServerResponse | null> {
        return Promise.resolve(null)
    }
}