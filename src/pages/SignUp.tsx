import { useEffect, useState } from "react"

import type { input , SignUpInterface } from "../interfaces"
import {  Link, useNavigate } from "react-router-dom"
import axios from "axios"
import Forma from "../components/Form"
import { Card } from "react-bootstrap"
import './SignUp.css'

const SignUp = () => {
    const inputs : Array<input> = [
        {
            type : "text" ,
            placeholder : "first name",
            name : "first_name",
            title : "Name"
        },        
        {
            type : "text" ,
            placeholder : "last name",
            name : "last_name"
        },    
        {
            type : "text" ,
            placeholder : "user name",
            name : "user_name",
            title : "user name"
        },    
        {
            type : "email" ,
            placeholder : "your email",
            name : "email",
            title : "Email"
        },
        {
            type : "password",
            placeholder : "******",
            name : "password",
            title : "Password"
        },
        {
            type : "password",
            placeholder : "******",
            name : "password_confirmation"
        }]
    const files : Array<input> = [{
            type : "file" ,
            name : "profile_image",
            title : "Profile Image",
            src:"/assets/icons/Upload.svg"
        }]
    const [data , setData] = useState({
        first_name : "" ,
        last_name: "" ,
        user_name: "majd" ,
        password_confirmation: "" ,
        email : "" ,
        password : "",
        profile_image : {}
        })
    const dataHandle = (data : SignUpInterface) =>  {
            setData(data)
        }
    const navigate = useNavigate()
    useEffect(() => {
        if(data.email != ""){
            axios.post ("https://dashboard-i552.onrender.com/api/register" , data , {
                headers :{
                "Accept" : "application/json",
                "content-type" : "multipart/form-data"
            }
            })
            .then(res => {console.log(res)
                localStorage.setItem("token" , res.data.data.token)
                navigate("/dashboard")
                })
            .catch(err => console.log(err))
        }
    } ,[data])
    return (
            <Card className="signup w-100 maxWidth cardPadding border border-white rounded20">
                <Card.Img className="mx-auto" variant="top" src="/assets/icons/fogalXLogo.svg" />
                <Card.Body className="cardBodyPadding">
                    <Card.Title className="text-center text-uppercase fS22 fw-semibold ">Sign up</Card.Title>
                    <Card.Text className="text-center fS14 fw-regular silverColor">Fill in the following fields to create an account.</Card.Text>
                </Card.Body>
                <Forma inputs ={inputs} files ={files} dataHandle = {dataHandle} submit="SIGN UP"/>
                <p className="text-center m-0 mt-2 mt-lg-3 fS14 silverColor">have an account <Link to="/" className="colorOrange">LogIn</Link> </p>
            </Card>
    )
}

export default SignUp 