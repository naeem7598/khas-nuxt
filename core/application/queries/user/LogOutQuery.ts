import BaseQuery from "~/core/application/queries/baseQueries";
import type {LocalStorageRepo} from "~/core/domain/repository/tools/LocalStorageRepo";


export class LogOutQuery extends BaseQuery<null, null, null, boolean> {
    protected localStorage: LocalStorageRepo;
    constructor() {
        super();
        this.localStorage = inject('localStorage') as LocalStorageRepo;
    }

    protected override doAction(params: null, token?: string): Promise<boolean> {
        this.localStorage.clear();
        return Promise.resolve(true);
    }
}