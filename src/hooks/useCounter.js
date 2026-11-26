import { useState } from "react"


const useCounter=(initial)=>{
    const [value, setValue]=useState(initial)
const inc=()=>{
setValue(prev=>prev+1)
}
const dec=()=>{
setValue(prev=>prev-1)
}
const reset=()=>{
setValue(0)
}
return{value, inc, dec, reset}


}

export default useCounter