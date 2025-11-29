import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import type { AddItem, input, item } from "../interfaces"
import Forma from "../components/Form"
import { Container } from "react-bootstrap"
import './AddItem.css'

const EditItem = () => {
    const navigate = useNavigate()
    const [item , setItem] = useState<item>()
    const [newItem , setNewItem] = useState<AddItem>()
    const params = useParams()
    useEffect(()=> {
            axios.get (`https://dashboard-i552.onrender.com/api/items/${params.id}` , {
                headers :{
                "Authorization" : `Bearer ${localStorage.getItem("token")}` ,
                "Accept" : "application/json"
            }
            })
            .then(res => {
                setItem(res.data)
                })
            .catch(err => console.log(err))
    } , [newItem])
    useEffect(()=> {
            axios.post (`https://dashboard-i552.onrender.com/api/items/${params.id}` ,{...newItem , _method : "PUT"} , {
                headers :{
                "Authorization" : `Bearer ${localStorage.getItem("token")}` ,
                "Accept" : "application/json",
                "content-type" : "multipart/form-data"
            }
            })
            .then(res => {
                setItem(res.data)
                navigate("/dashboard")
            })
            .catch(err => console.log(err))
    } , [newItem])
    const inputs : Array<input> = [
        {
            type : "text" ,
            placeholder : "name item ",
            name : "name",
            title : "Name",
            value : item?.name
        },        
        {
            type : "number",
            placeholder : "price item",
            name : "price",
            title : "Price" ,
            value : item?.price
        }]
    const files : Array<input> = [{
            type : "file" ,
            name : "image",
            title : "Image",
            src : item?.image_url || "/assets/img/defaultItem.png"
        }]
    const dataHandle = (data : AddItem) =>  {
        setNewItem(data)
    }
    return (
        <Container fluid className="w-100 h-100 whiteSpacing addItem ">
            <Link to= "/dashboard"><img src="/assets/icons/back.svg" alt="back logo" style={{width:"40px"}}/></Link>
            <Container fluid className="p-0 d-flex flex-column justify-content-evenly hieght90">
                <h2 className="fS60 fw-semibold titlePAdding m-0">EDIT ITEM</h2>
                <Forma inputs ={inputs} files ={files} dataHandle = {dataHandle} submit="Save"/>
            </Container>
        </Container>
    )
}

export default EditItem
