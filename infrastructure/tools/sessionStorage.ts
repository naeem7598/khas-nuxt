import type {LocalStorageRepo} from "~/core/domain/repository/tools/LocalStorageRepo";

export default class SessionStorage implements LocalStorageRepo {

    add<T>(key: string, value: T): void {
        const res = JSON.stringify(value)
        sessionStorage.setItem(key, res);
    }

    get<T>(key: string): T | null {
        const res = sessionStorage.getItem(key);
        if (res) {
            return JSON.parse(res) as T;
        }
        return null;
    }

    remove(key: string): void {
        sessionStorage.removeItem(key);
    }

    clear() {
        sessionStorage.clear();
    }
}