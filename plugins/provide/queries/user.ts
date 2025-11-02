import {LoginQuery} from "~/core/application/queries/user/LoginQuery";
import {LoginVerifyQuery} from "~/core/application/queries/user/loginVerifyQuery";
import {LogOutQuery} from "~/core/application/queries/user/LogOutQuery";
import GetLoggedUserQuery from "~/core/application/queries/user/GetLoggedUserQuery";

export default function () {
    const loginQuery = new LoginQuery();
    const loginVerifyQuery = new LoginVerifyQuery();
    const logoutQuery = new LogOutQuery();
    const getLoggedUserQuery = new GetLoggedUserQuery();
    return {
        loginQuery,
        loginVerifyQuery,
        logoutQuery,
        getLoggedUserQuery
    }
}