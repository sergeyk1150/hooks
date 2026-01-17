import { useState } from "react";

export function useToggle(defaultValue) {
    const [value, setValue] = useState(defaultValue)
    function toggleValue(value) {
        setValue(prev=>{
            return typeof value === 'boolean' ? value : !prev
        })
    }
    return [value, toggleValue]
}