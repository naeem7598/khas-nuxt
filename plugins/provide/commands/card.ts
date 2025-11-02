import {ActivePublicOtpCardCommand} from "~/core/application/commands/card/ActivePublicOtpCardCommand";
import {ActiveOtpCardCommand} from "~/core/application/commands/card/ActiveOtpCardCommand";
import {DeleteRequestCardCommand} from "~/core/application/commands/card/DeleteRequestCardCommand";
import {HarimRequestCommand} from "~/core/application/commands/card/HarimRequestCommand";
import {SetCardHotCommand} from "~/core/application/commands/card/SetCardHotCommand";
import {SetCardHotRequestCommand} from "~/core/application/commands/card/SetCardHotRequestCommand";
import {SetRequestCardCommand} from "~/core/application/commands/card/SetRequestCardCommand";

export default function (){
    const activePublicOtpCardCommand = new ActivePublicOtpCardCommand();
    const activeOtpCardCommand = new ActiveOtpCardCommand();
    const deleteRequestCardCommand = new DeleteRequestCardCommand();
    const harimRequestCommand = new HarimRequestCommand();
    const setCardHotCommand = new SetCardHotCommand();
    const setCardHotRequestCommand = new SetCardHotRequestCommand();
    const setRequestCardCommand = new SetRequestCardCommand();
    return {
        activePublicOtpCardCommand,
        activeOtpCardCommand,
        deleteRequestCardCommand,
        harimRequestCommand,
        setCardHotCommand,
        setCardHotRequestCommand,
        setRequestCardCommand
    }
}