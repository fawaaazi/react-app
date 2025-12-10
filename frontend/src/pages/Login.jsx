import { useState } from "react";
import {useNavigate} from "react-router-dom";
import "./Login.css"



function Login(){
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [error,setError] = useState("")
    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        setError("")
        try{
            let res = await fetch("http://127.0.0.1:3000/",{
                method: "POST",
                // headers:{"Content-type":"application/json"},
                data : JSON.stringify({email:email.trim(),password})
            })
            let data = await res.json()
            console.log(data)
            if(data.status == "ok"){
                navigate("/admin")
            }

        }
        catch(err){
            console.log(err)
            setError("Error occured")

        }
    }
    return (
        <>
            <div className="login-container">
                <form onSubmit={handleSubmit} >
                    <img src="public/vite.svg" alt=""/>
                    <h1>Wisdom Homes</h1>
                    <p>be the being beyond the comfortable</p>
                    <input type="email" name="username" value={email} onChange={(e)=> setEmail(e.target.value)} id="username" placeholder="Username or Email"/>
                    <input type="password" name="password" value={password} onChange={e => setPassword(e.target.value)} id="password" placeholder="Password"/>
                    {/* <input type="submit" name="submit" id="submit-btn" placeholder=""/> */}
                    <button type="submit">Submit</button>
                </form> 
            </div>
        </>
    )
}

export default Login 

    
        
    




