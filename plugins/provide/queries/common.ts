import {GeneralInfoQuery} from "~/core/application/queries/common/GeneralInfoQuery";

export default function (){
    const generalInfoQuery = new GeneralInfoQuery();
    return {
        generalInfoQuery
    }
}