export function useDynamicData<T>() {

    const data = ref<T[]>([]);
    const error = ref<string | null>(null);
    const loader = ref<boolean>(true);
    const total = ref<number>(0);
    const baseData = ref<number>(0);
    const loading = LoadingStore();

    const fetchData = async (queryFunc: any, param: any = null) => {
        loader.value = true;
        error.value = null;
        try {
            loading.setLoadingShow();
            const res = await queryFunc?.execute(param);
            total.value = res?.totalRows;
            data.value = res ? res.Result : null;
            error.value = res?.serverErrors?.[0];

        } catch (err: any) {
            loading.setLoadingHide();
            error.value = err?.data?.message || err.message || 'خطا در دریافت اطلاعات';
        } finally {
            loading.setLoadingHide();
            loader.value = false;
        }

        return {
            data: data.value,
            loader: loader.value,
            total: total.value,
            error: error.value,
            baseData: baseData.value
        };
    }

    return {
        data,
        loader,
        total,
        baseData,
        error,
        fetchData,
    }
}