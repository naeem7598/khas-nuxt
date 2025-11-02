import type {LocalStorageRepo} from "~/core/domain/repository/tools/LocalStorageRepo";

export default class LocalStorage implements LocalStorageRepo {

    add<T>(key: string, value: T): void {
        const res = JSON.stringify(value)
        localStorage.setItem(key, res)
    }

    get<T>(key: string): T | null {
        const res = localStorage.getItem(key);
        if (res) {
            return JSON.parse(res) as T;
        }
        return null;
    }

    remove(key: string): void {
        localStorage.removeItem(key);
    }

    clear() {
        localStorage.clear();
    }
}