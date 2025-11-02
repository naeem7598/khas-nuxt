import BaseRepository from "./base/BaseRepository";
import type {DepositRepo} from "~/core/domain/repository/deposit/depositRepo";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IEDeposit} from "~/core/domain/entities/deposit/IEDeposit";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import type {IEExternalTransferOut} from "~/core/domain/entities/deposit/external-transfer/IEExternalTransferOut";
import type {IEExternalTransfer} from "~/core/domain/entities/deposit/external-transfer/IEExternalTransfer";
import type {IEDepositTransfer} from "~/core/domain/entities/deposit/internal-transfer/IEDepositTransfer";
import type {IEDepositStatement} from "~/core/domain/entities/deposit/statment/IEDepositStatement";

export class DepositService extends BaseRepository implements DepositRepo {

    constructor() {
        super(useRuntimeConfig().public.baseUrl, '');
    }

    deposits(): Promise<IEResultList<IEDeposit> | null> {
        return this.http.get('core/deposits');
    }

    mappedDeposits(): Promise<IEResultList<IEDeposit> | null> {
        return this.http.get('core/mappedDeposits');
    }

    externalTransfer(body: IEExternalTransfer): Promise<IEResultObject<IEExternalTransferOut> | null> {
        return this.http.post('payment/bt/transfer', body);
    }

    externalTransferRequest(body: IEExternalTransfer): Promise<IEResultObject<IEExternalTransferOut> | null> {
        return this.http.post('payment/bt/request', body);
    }

    depositTransfer(body: IEDepositTransfer): Promise<IEResultObject<IEDepositTransfer> | null> {
        return this.http.post('/core/deposit/transfer', body);
    }

    getDepositOwner(sourceDepositNumber: string, destinationDepositNumber: string): Promise<IEResultObject<IEExternalTransferOut> | null> {
        return this.http.get('/core/deposit/owner/' + sourceDepositNumber + '/' + destinationDepositNumber);
    }

    getDepositDetails(depositNumber: string): Promise<IEResultObject<IEDeposit> | null> {
        return this.http.get('/core/deposit/' + depositNumber);
    }

    depositStatement(depositNumber: string, fromDate: string, toDate: string): Promise<IEResultList<IEDepositStatement> | null> {
        return this.http.get('/core/deposit/statement/' + depositNumber + '/' + fromDate + '/' + toDate);
    }

    openAccount(depositNumber: string): Promise<IEResultObject<boolean> | null> {
        return this.http.get('/payment/bt/transfer/openAccount/' + depositNumber);
    }
}