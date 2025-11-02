import BaseQuery from "~/core/application/queries/baseQueries";
import {inject} from "vue";
import type {CommonRepo} from "~/core/domain/repository/commone/commonRepo";

export class GeneralInfoQuery extends BaseQuery<null, any, null, any>{
    protected commonRepo: CommonRepo;

    constructor() {
        super();
        this.commonRepo = inject('commonService') as CommonRepo;
    }

    protected override doAction(params: null, token?: string): Promise<any> {
        return this.commonRepo.generalInfo();
    }
}