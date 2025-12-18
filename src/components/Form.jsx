import { memo, useState } from "react"
import Display from "./DisplayData.jsx"


function Form() {

    let [name, setName] = useState("")
    let [address, setAddress] = useState("")

    let updateName = (e) => {
        setName(e.target.value)
    }
    let updateAddress = (e) => {
        setAddress  (e.target.value)
    }

    return (
        <>
            <div>
                <h1>Data</h1>
                <label >
                    Name:
                    <input value={name} onChange={updateName} type="text" />
                </label>
                <br />
                <br />
                <label >
                    Address:
                    <input value = {address} onChange={updateAddress} type="text" />
                </label>
            </div>
            <Display name={name}/>

            
        </>
    )
}

export default Form