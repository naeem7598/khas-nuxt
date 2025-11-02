import {BaseRequest} from "~/core/application/baseRequest";

export default abstract class BaseCommand<UserInput, UserOutput, ServerParams, ServerResponse> extends BaseRequest<UserInput, UserOutput, ServerParams, ServerResponse>{
    override async execute(input: UserInput) : Promise<UserOutput | null> {
        if(this.validate(input)) {
            let serverParams = this.mapUserInput(input)
            const res = await this.doAction(serverParams)
            if(res) {
                return Promise.resolve(this.mapResponse(res))
            }
        }

        throw new Error("The input is not valid.");
    }
}