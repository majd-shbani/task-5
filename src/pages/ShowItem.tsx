import { Container, Image } from "react-bootstrap"
import { Link, useParams } from "react-router-dom"
import type { item } from "../interfaces"
import { useEffect, useState } from "react"
import axios from "axios"
import './ShowItem.css'


const ShowItem = () => {
    const params = useParams()
    const [item , setItem] = useState<item>()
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
    } , [params.id])
    if (!item) return <Container>loading...</Container>
    const formatedGreateAt = new Date(item.created_at).toLocaleDateString('en-us' , {
        year: 'numeric',
        month : '2-digit',
        day : '2-digit'
    })
    const formatedUpdatedAt = new Date(item.updated_at).toLocaleDateString('en-us' , {
        year: 'numeric',
        month : '2-digit',
        day : '2-digit'
    })
    return (
        <Container fluid className="w-100 d-flex flex-column justify-content-between showItem gap40">
            <Link to= "/dashboard"><img src="/assets/icons/back.svg" alt="back logo" style={{width:"40px"}}/></Link>
            <h2 className="fS60 fw-semibold titlePAdding m-0 w-100">{item?.name}</h2>
            <Container className="imgContainer  mx-auto w-100 px-1 px-lg-4 py-1 py-lg-2" >
                <Image src={item.image_url} alt={item.name} className="w-100 rounded-2" onError={(e) => {
                const target= e.target as HTMLImageElement
                target.src="/assets/img/defaultItem.png"}} />
            </Container>
            <Container className="w-100 d-flex mx-auto p-0 align-items-center justify-content-between gap-3">
                <b className="fS45">price: <span className="cHalfGray fS40 fw-medium">{item?.price}</span></b>
                <b className="fS45">Added At: <span className="cHalfGray fS40 fw-medium">{formatedGreateAt}</span></b>
            </Container>
            <b className=" fS45 mx-auto">Updated At: <span className="cHalfGray fS40 fw-medium">{formatedUpdatedAt}</span></b>
        </Container>
    )
}

export default ShowItem
