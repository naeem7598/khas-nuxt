import LocalStorage from "../../../infrastructure/tools/localStorage";
import SessionStorage from "../../../infrastructure/tools/sessionStorage";

export default function () {
    const localStorage = new LocalStorage();
    const sessionStorage = new SessionStorage();

    return {
        localStorage,
        sessionStorage
    }
}