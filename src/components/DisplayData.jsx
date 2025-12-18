import { memo } from "react";

let Display = memo(function DisplayData ({name}) {

    console.log("Addresss-->" )
    return (
        <div>
            <h1>Welcome {name}</h1>
        </div>
    )
})

export default Display;