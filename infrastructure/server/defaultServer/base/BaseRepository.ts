import {Http, type IHttp} from "./Http";

export default class BaseRepository {
    protected http: IHttp;

    constructor(baseUrl: string, sectionUrl: string) {
        this.http = new Http(baseUrl, sectionUrl);
    }

}