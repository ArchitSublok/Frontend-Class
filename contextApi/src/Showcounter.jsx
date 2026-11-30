import React, { useContext } from "react"
import { Countercontext } from "./Countercontext"

const Showcounter=()=>{
    const count=useContext(Countercontext)
    return(
        <>
            <h1>Show Counter Value</h1>
        </>
    )
}

export default Showcounter