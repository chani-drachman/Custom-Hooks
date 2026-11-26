import { useState } from "react"


const useCounterWithStep=(initial, step)=>{
    const [value, setValue]=useState(initial)
const inc=()=>{
setValue(prev=>prev+step)
}
const dec=()=>{
setValue(prev=>prev-step)
}
const reset=()=>{
setValue(0)
}
return{value, inc, dec, reset}


}

export default useCounterWithStep