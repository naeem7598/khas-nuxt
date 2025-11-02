import {PayLoanCommand} from "~/core/application/commands/loan/PayLoanCommand";
import {SignRequestCommand} from "~/core/application/commands/loan/SignRequestCommand";
import {UploadFileCommand} from "~/core/application/commands/loan/upload/UploadFileCommand";
import {DeleteFileCommand} from "~/core/application/commands/loan/upload/DeleteFileCommand";
import {DeletePromissoryCommand} from "~/core/application/commands/loan/DeletePromissoryCommand";
import {AddPromissoryCommand} from "~/core/application/commands/loan/AddPromissoryCommand";
import {RegSignRequestCommand} from "~/core/application/commands/loan/RegSignRequestCommand";
import {GuaranteeCommitCommand} from "~/core/application/commands/loan/guaranty/GuaranteeCommitCommand";
import {GuaranteeDeleteCommand} from "~/core/application/commands/loan/guaranty/GuaranteeDeleteCommand";
import {SetChequeIssuersCommand} from "~/core/application/commands/loan/guaranty/SetChequeIssuersCommand";

export default function () {
    const payLoanCommand = new PayLoanCommand();
    const signRequestCommand = new SignRequestCommand();
    const regSignRequestQuery = new RegSignRequestCommand();
    const guaranteeCommitCommand = new GuaranteeCommitCommand();
    const guaranteeDeleteCommand = new GuaranteeDeleteCommand();
    const setChequeIssuersCommand = new SetChequeIssuersCommand();
    const uploadFileCommand = new UploadFileCommand();
    const deleteFileCommand = new DeleteFileCommand();
    const addPromissoryCommand = new AddPromissoryCommand();
    const deletePromissoryCommand = new DeletePromissoryCommand();

    return {
        payLoanCommand,
        signRequestCommand,
        regSignRequestQuery,
        guaranteeCommitCommand,
        guaranteeDeleteCommand,
        setChequeIssuersCommand,
        uploadFileCommand,
        deleteFileCommand,
        addPromissoryCommand,
        deletePromissoryCommand
    }
}
