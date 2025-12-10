import { useState, useEffect } from "react";
import { Navigate, } from "react-router-dom";
import "./Admin.css"

function AttendanceTable({data}){
    let count = 1;
    console.log(data)
    return(
        <table border="0" cellPadding="8">
            <thead>
                <tr>
                <th>SI No</th>
                <th>Name</th>
                <th>No Of Days Present</th>
                </tr>
            </thead>

            <tbody>
                {data.map((st) => (
                <tr>
                    <td>{count++}</td>
                    <td><h3>{st.name}</h3></td>
                    <td className="day-field"><input type="number" name={st.name} min="0" max="31" className="input-days" onKeyDownCapture={handleKeyDown} /></td>
                </tr>
                ))}
            </tbody>
        </table>
    )
}


function handleKeyDown(e){    
        const inputs = document.querySelectorAll(".input-days")
        let index = inputs.indexOf(e.target)
            if(e.key === "Enter"){
            e.preventDefault()
            if(inputs[index +1]){
                inputs[index +1].focus()
            }

        }
}

function handleSubmit(e){
    e.preventDefault()
}

function Admin(){
    let [data,setData] = useState(null)
    let [response, setResponse] = useState(null)
    let [loading,setLoading] = useState(true)
    useEffect(()=>{
        async function useLoaderData(){
            setLoading(true)
            try{
                let res = await fetch("http://127.0.0.1:3000/",{
                            method: "GET",
                             headers:{"Content-type":"application/json"},
                })
                setResponse(res)
                data = await res.json()
                setData(data)
                console.log(data)

            }
            catch(err){
                console.log(err)
            }
            setLoading(false)
        }
        useLoaderData()
    
    },[])
    if(loading){
        return(
            <div>
                <h1>
                    Loading....
                </h1>
            </div>
        )
    }
            return(
                <form onSubmit={handleSubmit}>
                    <AttendanceTable data={data} />
                    <input type="submit" placeholder="Submit" id="submit-btn" />
                </form>
            )
        }

export default Admin