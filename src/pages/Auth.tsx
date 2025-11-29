import { Outlet, useNavigate } from "react-router-dom"
import './Auth.css'
import { useEffect } from "react"

const Auth = () => {
    const navigate = useNavigate()
    useEffect( ()=> {
        if (localStorage.getItem("token")) {
            navigate("/dashboard")
        }
    } , [])
    return (
        <div className="auth vh-100 d-flex align-items-center justify-content-center ">
            <Outlet/>
        </div>
    )
}

export default Auth
