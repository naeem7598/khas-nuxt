import {DepositListQuery} from "~/core/application/queries/deposit/DepositListQuery";
import {MappedDepositsQuery} from "~/core/application/queries/deposit/MappedDepositsQuery";
import {DepositOwnerQuery} from "~/core/application/queries/deposit/DepositOwnerQuery";
import {DepositStatementQuery} from "~/core/application/queries/deposit/DepositStatementQuery";
import {DepositDetailsQuery} from "~/core/application/queries/deposit/DepositDetailsQuery";
import {OpenAccountQuery} from "~/core/application/queries/deposit/OpenAccountQuery";

export default function () {
    const depositListQuery = new DepositListQuery();
    const mappedDepositListQuery = new MappedDepositsQuery();
    const depositOwnerQuery = new DepositOwnerQuery();
    const depositStatementQuery = new DepositStatementQuery();
    const depositDetailsQuery = new DepositDetailsQuery();
    const openAccountQuery = new OpenAccountQuery();

    return {
        depositListQuery,
        mappedDepositListQuery,
        depositOwnerQuery,
        depositStatementQuery,
        depositDetailsQuery,
        openAccountQuery
    }
}