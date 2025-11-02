import {DepositTransferCommand} from "~/core/application/commands/deposit/DepositTransferCommand";
import {ExternalTransferCommand} from "~/core/application/commands/deposit/ExternalTransferCommand";
import {ExternalTransferRequestCommand} from "~/core/application/commands/deposit/ExternalTransferRequestCommand";

export default function () {
    const depositTransferCommand = new DepositTransferCommand();
    const externalTransferCommand = new ExternalTransferCommand();
    const externalTransferRequestCommand = new ExternalTransferRequestCommand();

    return {
        depositTransferCommand,
        externalTransferCommand,
        externalTransferRequestCommand
    }
}