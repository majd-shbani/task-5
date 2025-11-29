import { useEffect, useState } from "react"
import type { input, loginInterface } from "../interfaces"
import { Link, useNavigate } from "react-router-dom"
import { Card } from "react-bootstrap"
import Forma from "../components/Form"



const LogIn = () => {
    const navigate = useNavigate()
    const [data , setData] = useState({
        email : "" ,
        password : ""
        })
    useEffect(() => {
        if(data.email != ""){
            fetch( "https://dashboard-i552.onrender.com/api/login",{
                method : "POST" ,
                headers :{
                    "Accept" : "application/json",
                    "content-type" : "application/json"
                },
                body : JSON.stringify(data)
            })
            .then(res => res.json())
            .then(res => {console.log(res)
                localStorage.setItem("token" , res.token)
                navigate("/dashboard")
                })
            .catch(err => console.log(err))
        }
    } ,[data])
    const dataHandle = (data : loginInterface) =>  {
        setData(data)
    }
    const inputs : Array<input> = [
        {
            type : "email" ,
            placeholder : "Enter your email ",
            name : "email",
            title : "Email"
        },        
        {
            type : "password",
            placeholder : "Enter your password",
            name : "password",
            title : "Password"
        }]
    return (
            <Card className="maxWidth w-100 cardPadding border border-white rounded20">
                <Card.Img className="mx-auto " variant="top" src="/assets/icons/fogalXLogo.svg" />
                <Card.Body className="cardBodyPadding">
                    <Card.Title className="text-center text-uppercase fS22 fw-semibold ">Sign In</Card.Title>
                    <Card.Text className="text-center fS14 fw-regular silverColor">Enter your credentials to access your account</Card.Text>
                </Card.Body>
            <Forma inputs ={inputs} submit="SIGN IN" dataHandle = {dataHandle}  />
            <p className="text-center pt-4 m-0 mb21 fS14 silverColor">Don’t have an account? <Link to="/SignUp" className="colorOrange">Create one</Link> </p>
            </Card>
    )
}

export default LogIn
