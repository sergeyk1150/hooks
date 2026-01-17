import { useState } from "react"
import { useWindowEvent } from "./useWindowEvent"

export function useWindowScroll() {
    const [scroll, setScroll] = useState({
        y: window.scrollY,
        x: window.scrollX,
    })
    const onScroll = () => {
        setScroll(prev=>({
            ...prev,
            y: window.scrollY,
            x: window.scrollX,
        }))
    }
    const scrollTo = (params) => {
        setScroll(prev=>({
            ...prev,
            ...params
        }))
    }

    window.scrollTo(scroll.x, scroll.y)

    useWindowEvent('scroll', onScroll)

    return [scroll, scrollTo]
}