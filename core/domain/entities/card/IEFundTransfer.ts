export interface IEFundTransfer {
    /// مبلغ
    amount: number,
    /// شماره کارت مبدا
    sourcePan: string,
    /// cvv2
    cvv2: string,
    /// تاریخ انقضاء کارت
    expireDate: string,
    /// رمز دوم
    pin: string,
    /// شماره کارت مقصد
    destinationPan: string,
    /// کلید انتقال وجه
    transferKey?: string,
    /// نام صاحب کارت مقصد
    destinationFirstName?: string,
    /// نلم خانوادگی صاحب کارت مقصد
    destinationLastName?: string,
    /// شماره مرجع استعلام
    inqueryRefNo?: string,
    /// کد پاسخ
    responseCode?: string,
    /// متن پاسخ
    responseText?: string,
    /// زمان پاسخ شمسی
    responseDateFa?: string,
    /// زمان پاسخ
    responseTime?: string,
    refNo?: string,
    stan?: string,
}