import getDepositQuery from './provide/queries/deposit';
import getLoansQuery from './provide/queries/loans';
import getCardQuery from './provide/queries/card';
import getUserQuery from './provide/queries/user';
import getReportQuery from './provide/queries/report';
import getCommonQuery from './provide/queries/common';

export default defineNuxtPlugin((nuxtApp) => {
    const depositQueries = getDepositQuery();
    const loansQueries = getLoansQuery();
    const cardQuery = getCardQuery();
    const authQueries = getUserQuery();
    const reportQuery = getReportQuery();
    const commonQuery = getCommonQuery();
    const instances = {
        ...depositQueries,
        ...loansQueries,
        ...cardQuery,
        ...authQueries,
        ...reportQuery,
        ...commonQuery
    }
    for (const [key, value] of Object.entries(instances)) {
        nuxtApp.vueApp.provide(key, value);
    }
})