export interface IBaseInputProps {
    label?: string,
    readonly?: boolean,
    inputId?:string,
    disabled?: boolean,
    name?: string;
}
export interface IBaseTextInputProps extends IBaseInputProps {
    maxlength?: string | number,
    minlength?: string | number,
    placeholder?: string
}