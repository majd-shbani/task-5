import {  Link, useNavigate } from "react-router-dom"
import type { AddItem, input } from "../interfaces"
import { useEffect, useState } from "react"
import axios from "axios"
import './AddItem.css'
import { Container } from "react-bootstrap"
import Forma from "../components/Form"


const AddItem = () => {
    const [data , setData] = useState<AddItem>({
        name : "" ,
        price : "",
        image: null
    })
    const dataHandle = (data : AddItem) =>  {
        setData(data)
    }
    const inputs : Array<input> = [
        {
            type : "text" ,
            placeholder : "Enter the product name",
            name : "name",
            title : "Name"
        },        
        {
            type : "number" ,
            placeholder : "Enter the product price",
            name : "price",
            title : "Price"
        }]
    const files : Array<input> = [{
            type : "file" ,
            name : "image",
            title : "Image",
            src:"/assets/icons/Upload.svg" 
        }]
    const navigate = useNavigate()
    useEffect(() => {
            axios.post ("https://dashboard-i552.onrender.com/api/items" , data , {
                headers :{
                "Authorization" : `Bearer ${localStorage.getItem("token")}`,
                "Accept" : "application/json",
                "content-type" :"multipart/form-data"
            }
            })
            .then(res => {navigate("/dashboard")})
            .catch(err => console.log(err))
    } ,[data])
    return (
        <Container fluid className="w-100 whiteSpacing addItem m-0">
            <Link to= "/dashboard"><img src="/assets/icons/back.svg" alt="back logo" style={{width:"40px"}}/></Link>
            <Container fluid className="p-0 d-flex flex-column justify-content-evenly hieght90">
                <h2 className="fS60 fw-semibold titlePAdding m-0">ADD NEW ITEM</h2>
                <Forma inputs={inputs} files={files} dataHandle = {dataHandle} submit="Save"/>
            </Container>
        </Container>
    )
}

export default AddItem
