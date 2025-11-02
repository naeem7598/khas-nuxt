export interface IECard {
    /// شماره کارت
    pan: string,
    /// شماره سپرده
    depositNumber: string,
    /// نام مشتری
    customerFirstName: string,
    /// نام خانوادگی مشتری
    customerLastName: string,
    /// نوع کارت
    cardTypeResponse: number,
    /// وضعیت کارت
    cardStatus: number,
    /// شرح وضعیت کارت
    cardStatusCause: number,
    /// شماره مشتری
    cif: number,
    expireDate: string,
    expireDateFa: string,
    issueDate: string
    cardTypeResponseText: string;
    cardStatusText: string;
}