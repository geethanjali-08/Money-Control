import { send } from "process";
import { use, useEffect, useState } from "react";
import { sendSignedRequest } from "../api/deviceAPi";

export default  function Hello() {
    const [username,setUsername] = useState("");

    useEffect(() => {
        async function fetchData(){
        try{
            const data=await sendSignedRequest("http://127.0.0.1:8000/api/hello/",{},"GET");
            setUsername(data.username);
        }catch(error){
            console.error("Error fetching data:", error);
        }
    }
    fetchData();
    }, []);

    return (
        <h1>Hello {username}</h1>
    )
}