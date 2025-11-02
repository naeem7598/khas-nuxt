import BaseQuery from "~/core/application/queries/baseQueries";
import type {IVUser} from "~/core/application/viewModels/user/IVUser";
import type {IVResultObject} from "~/core/application/viewModels/comman/IVResultObject";
import type {LocalStorageRepo} from "~/core/domain/repository/tools/LocalStorageRepo";

export default class GetLoggedUserQuery extends BaseQuery<any, IVUser, any, IVResultObject<IVUser>> {
    protected localStorage: LocalStorageRepo;
    constructor() {
        super();
        this.localStorage = inject('localStorage') as LocalStorageRepo;
    }
    protected override doAction(params: any, token?: string): Promise<IVResultObject<IVUser> | null> {
        return Promise.resolve(this.localStorage.get('user'));
    }
}