import axios from "axios"
import { Button, Card, Container } from "react-bootstrap"
import { Outlet, useNavigate } from "react-router-dom"
import './Root.css'


const Root = () => {
    const navigate = useNavigate()
    const signOut = () => {
        axios.post ("https://dashboard-i552.onrender.com/api/logout" , null ,{ 
            headers : {
                "Accept" : "application/json",
                "Authorization" : `Bearer ${localStorage.getItem("token")}`
        }})
        .then( res => {console.log(res)})
        localStorage.removeItem("token")
        navigate("/")
    }
    return (
        <Container fluid className="root vh-100 w-100 d-flex p-0"  >
            <Card className="h-100 text-center w-50 w-lg-100 rootCard bg rounded-0 " >
                <Card.Img className="mx-auto rounded-0" variant="top" src="/assets/icons/fogalXLogo.svg"   style={{width:`97px`, borderLeft:"4px solid #F8D442", paddingLeft : "12px"}} alt="fogal x logo"/>
                <Container fluid className="cardBodyPadding flex-none">
                    <Card.Img variant="top" src="/assets/img/majd.jpg" className="mx-auto rounded-circle" alt="profile picture" style={{maxWidth:"141px"}}/>
                    <Card.Title className="pt-3 fS17 fw-bold m-0">majd shbani</Card.Title>
                </Container>   
                <Card.Body className="p-0 d-flex flex-column gap-3"  >
                    <Button variant="primary" className="p-1 p-lg-2 bGColor rounded-1 border-0 text-center text-black fS14 fw-medium"><img src="/assets/icons/boxs.svg" alt="boxs" style={{width:`20px`}} className="me-1 me-lg-2"/>Products</Button>
                    <Button variant="primary" className="text-center mx-auto rounded-1 bg border-0 text-black fS14 fw-medium" ><img src="/assets/icons/bookmark.svg" alt="bookmark" style={{width:`12px`}} className=" me-2 marginRight" />Favorites</Button>
                    <Button variant="primary" className="text-center  mx-auto rounded-1 bg border-0 text-black fS14 fw-medium"><img src="/assets/icons/bookmark.svg" alt="bookmark" style={{width:`12px`}} className=" me-2 marginRight"/>order list</Button>
                </Card.Body> 
                    <Button variant="primary" className="bg border-0 fS17 p-0 text-black" onClick={signOut}>logout<img src="/assets/icons/signOut.svg" alt="sign out logo" className="logOutMargin" /></Button>
            </Card>
            <Outlet/>
        </Container>
    )
}

export default Root
