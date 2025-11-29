
export interface input {
    type : string
    placeholder? : string
    name : string
    value? : string
    title? : string
    src?:string
}

export interface FormProps<T> {
    inputs:Array<input>
    files?:Array<input>
    submit?:string
    dataHandle : (data : T) => void 
}
export interface loginInterface {
    email : string 
    password: string
}
export interface SignUpInterface extends loginInterface {
    first_name : string
    last_name : string
    user_name:string
    email : string
    password : string
    password_confirmation: string
    profile_image : File | {}
}
export interface item {
    id : number 
    price : string
    name : string 
    image_url : string
    created_at : string
    updated_at : string
}

export interface AddItem {
    price : string
    name : string 
    image : File | null
}