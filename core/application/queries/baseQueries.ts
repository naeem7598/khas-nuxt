import {BaseRequest} from "~/core/application/baseRequest";

export default abstract class BaseQuery<UserInput, UserOutput, ServerParams, ServerResponse> extends BaseRequest<UserInput, UserOutput, ServerParams, ServerResponse> {

   override async execute(input: UserInput): Promise<UserOutput | null> {
        let serverParams = this.mapUserInput(input);
        const res = await this.doAction(serverParams);
        if (res)
            return Promise.resolve(this.mapResponse(res));
        return Promise.resolve(null);
    }
}