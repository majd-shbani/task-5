
import { useRef, type FormEvent } from "react"
import type { FormProps } from "../interfaces"
import { Button, Container, Form } from "react-bootstrap"


const Forma = ({inputs , files , submit , dataHandle} : FormProps<T>) => {
    const fileRef = useRef<HTMLInputElement>(null)
    let data = (inputs[0].value) ?  {
        [inputs[0].name] : inputs[0].value,
        [inputs[1].name] : inputs[1].value 
    } : {}
    const sendData = (event : FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        dataHandle(data)
    }
    return (
        <Form onSubmit={sendData} className="d-flex flex-column gap-2 gap-xxl-3">
            {inputs.map((input , index) => {
                return(
                    <Container key={index} className={`p-0 item-${index+1}`}>
                        <Form.Label  className="mb-1 mb-lg-2 fS14 fw-medium silverColor" aria-required>{input.title}</Form.Label>
                        <Form.Control className="p-1 p-lg-2 inpuPadding rounded-1 fS12 fw-regular" defaultValue={input.value} type={input.type} placeholder={input.placeholder} onChange={(event) =>{data ={ ...data , [input.name] : event.target.value} }}/>
                    </Container>
                )
            })}
            {files?.map((file , index) => {
                return(
                    <Container key={index} className={`p-0 twoColumn`}>
                        <Form.Label className="mb-1 mb-lg-2 fS14 fw-medium silverColor">{file.title}</Form.Label>
                        <Form.Control ref={fileRef} style={{display : "none"}} className="p-2 rounded-1 fS12 fw-regular grayColor"  type={file.type} placeholder={file.placeholder} onChange={(event) =>{data ={ ...data , [file.name] : event.target.files?.[0]} } }/>
                        <div className="m-0 p-0 column d-flex flex-column align-items-center justify-content-center photoInput rounded-1">
                            <img onClick={() => fileRef.current?.click()} src={file.src} alt="Upload logo" style={{width:"40px"}} />
                        </div>
                    </Container>
                )
            })}
            <Button className="w-100 marginTopButton bGColor mx-auto border-0 buttonsPadding fw-medium fS14 rounded-1" variant="primary" type="submit">{submit}</Button>
        </Form>
    )
}

export default Forma 