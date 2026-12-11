import { useState } from "react"

function Profile(){
    const [follow, setFollow] = useState(false);
    return(
        <>
        <div className="h-screen w-screen bg-blue-300 flex justify-center items-center">
         <div className="h-80 w-180 bg-white  rounded-4xl p-20 flex-col justify-center items-center">
            <h1 className="text-2xl font-bold m-2"> Teja</h1>
            <h1 className="m-2"> Software Engineer . Hyderabad</h1>
           
            <button className="w-130 h-8 rounded-xl bg-blue-300 text-white m-2 " onClick={()=>setFollow(!follow)}>{follow?"Following":"Follow"}</button>
            <h1 className="m-2">{follow?"You are now following Teja":""}</h1>
         </div>
         </div>
        </>
    )
}

export default Profile