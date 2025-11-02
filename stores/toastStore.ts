import {reactive, watch} from 'vue'

export const toastStore = defineStore("toastStore", () => {

    const toast = useToast()

    function showToast(severity: "success" | "info" | "warn" | "error" | "secondary" | "contrast" | undefined, summary: string, detail: string) {
        toast.add({severity: severity, summary: summary, detail: detail, life: 3000});
    }

    return {
        showToast
    }
})