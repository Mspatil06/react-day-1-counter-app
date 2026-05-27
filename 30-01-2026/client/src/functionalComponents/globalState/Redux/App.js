
import { createStore } from 'redux'

let initialState={
sum:100

}

function reducer(state=initialState,Actions){
    switch(Actions.type){
        case "a":
            console.log(Actions.payload)
            return {...state,
                sum:state.sum+1
            }
        case "b":
             return  {...state,
                sum:state.sum-1
            }
            default:
                return state
        
    }

}

export let store=createStore(reducer)
// console.log(a)
