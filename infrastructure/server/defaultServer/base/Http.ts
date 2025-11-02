import type {LocalStorageRepo} from "~/core/domain/repository/tools/LocalStorageRepo";
import type {IEResultList} from "~/core/domain/entities/common/IEResultList";
import type {IEResultObject} from "~/core/domain/entities/common/IEResultObject";
import {inject} from "vue";


export interface IHttp {
    get<T>(url:String, params?:any): Promise<T | null>;
    post<T>(url:String, body:any): Promise<T | null>;
    delete<T>(url:String): Promise<T | null>;
    put<T>(url:String,body:any): Promise<T | null>;
    setRCaptcha(token:string):void;
    postFormData<T>(url:string,params:FormData): Promise<T | null>;
}
type RequestParam = { method: 'GET' | 'POST' | 'DELETE' | 'PUT', url: string, body?: any, params?: any }

export class Http implements IHttp {
    protected static headers: Record<string, string> = {
        'Content-Type': 'application/json'
    }
     protected localStorage: LocalStorageRepo;
     protected baseUrl: string;

     constructor(baseUrl: string, private sectionUrl: string) {
         this.localStorage = inject<LocalStorageRepo>('localStorage') as LocalStorageRepo;
         this.baseUrl = baseUrl;
     }


    protected async request<T>({method, url, body, params}: RequestParam): Promise<T | null> {
        const token = localStorage.getItem('token');
        const toast = toastStore();
        const fullUrl = this.baseUrl + (this.sectionUrl ? ('/' + this.sectionUrl) : this.sectionUrl) + '/' + url;

        if (token)
            Http.headers = {Authorization: `Bearer ${token}`};

        try {
            return await $fetch<T>(fullUrl, {
                body,
                params,
                method,
                headers: Http.headers,
                onRequest: this.onRequest,
                onResponse: this.onResponse
            });
        } catch (error) {
            toast.showToast( 'error', 'خطا', 'مشکل درسامانه بوجودآمده لطفا بعدا تلاش کنید');
            return Promise.resolve(null);
        }
    }

    protected onResponse(context: any) {
        const response: IEResultList<any> | IEResultObject<any> = context.response._data;
        const toast = toastStore()

        const {serverErrors} = response;

        if (context.response && context.response.status === 401) {
            localStorage.clear();
            toast.showToast( 'error', 'خطا', 'حضور شما منقضی شده است. لطفا دوباره وارد شوید');
            const router = useRouter();
            router.push('/');
        } else {
            if (serverErrors && serverErrors.length) {
                const message = serverErrors[0];
                toast.showToast( 'error', 'خطا', message.hint);
            }
        }
    }

    protected onRequest(req: any) {
    }

    get<T>(url: string, params: any): Promise<T | null> {
        return this.request<T>({method: 'GET', url, params});
    }

    post<T>(url: string, body: any): Promise<T | null> {
        return this.request<T>({method: 'POST', url, body});
    }

    delete<T>(url: string): Promise<T | null> {
        return this.request<T>({method: 'DELETE', url});
    }

    put<T>(url: string, body: any): Promise<T | null> {
        return this.request<T>({method: 'PUT', url, body});
    }

    setRCaptcha(token: string): void {
        Http.headers['arcaptcha-token'] = token;
    }
    postFormData<T>(url: string, body: FormData): Promise<T | null> {
         return this.request<T>({method: 'POST', url, body});
    }
 }