import { useMemo, useReducer } from "react"

const ACTIONS = {
  TOGGLE: 'TOGGLE',
  SET: 'SET',
};

const reducer = (state, action) => {
    const { type, payload } = action

    switch (type) {
        case ACTIONS.SET: {
            return {
                ...state,
                value: payload
            }
        }
        case ACTIONS.TOGGLE: {
            const currentIndex = payload.indexOf(state.value)
            const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % payload.length
            return {
                ...state,
                value: payload[nextIndex]
            }
        }
        default: 
            return state
    }
}

export function useToggle(array) {
    const values = useMemo(()=>{
        if (array) {
            return array
        }
        return [true, false]
    },[array])

    const [state, dispatch] = useReducer(reducer, {value: values[0]})

    const toggle = (param) => {
       if (param === undefined) {
        console.log('123')
            dispatch({
                type: ACTIONS.TOGGLE,
                payload: values
            })
            return
       }
       if (values.includes(param)) {
        dispatch({
            type: ACTIONS.SET,
            payload: param
        })
       }
    }
    
    return [state.value, toggle]
}