import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IEDeposit} from "~/core/domain/entities/deposit/IEDeposit";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEExternalTransferOut} from "~/core/domain/entities/deposit/external-transfer/IEExternalTransferOut";
import type {IEExternalTransfer} from "~/core/domain/entities/deposit/external-transfer/IEExternalTransfer";
import type {IEDepositTransfer} from "~/core/domain/entities/deposit/internal-transfer/IEDepositTransfer";
import type {IEDepositStatement} from "~/core/domain/entities/deposit/statment/IEDepositStatement";

export interface DepositRepo {
    deposits(): Promise<IEResultList<IEDeposit> | null>;

    mappedDeposits(): Promise<IEResultList<IEDeposit> | null>;

    externalTransfer(body: IEExternalTransfer): Promise<IEResultObject<IEExternalTransferOut> | null>;

    externalTransferRequest(body: IEExternalTransfer): Promise<IEResultObject<IEExternalTransferOut> | null>;

    getDepositOwner(sourceDepositNumber: string, destinationDepositNumber: string): Promise<IEResultObject<IEExternalTransferOut> | null>;

    depositTransfer(body: IEDepositTransfer): Promise<IEResultObject<IEDepositTransfer> | null>;

    getDepositDetails(depositNumber: string): Promise<IEResultObject<IEDeposit> | null>;

    depositStatement(depositNumber: string, fromDate: string, toDate: string): Promise<IEResultList<IEDepositStatement> | null>;

    openAccount(depositNumber: string): Promise<IEResultObject<boolean> | null>;
}