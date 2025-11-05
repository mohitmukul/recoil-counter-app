import { atom, selector } from "recoil";

export const CounterAtom=atom({
    key:"counter",
    default:0
})
export const even=selector({
    key:'iseven',
    get:function({get}){
        const even=get(CounterAtom)

        const iseven=even%2==0?true:false
        return iseven;
    }
})