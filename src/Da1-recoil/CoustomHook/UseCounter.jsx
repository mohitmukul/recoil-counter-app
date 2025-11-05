import { useSetRecoilState } from "recoil"
import { CounterAtom } from "../atoms/CounterAtom"

export const useCounter=()=>{

 const setCount=useSetRecoilState(CounterAtom)
   


    function Increase(){

       
        return setCount(c=>c+1)
       

    }
    function Decrease(){
       

         return  setCount(c=>c-1)


    }
    function Reset(){
       

         return  setCount(0)


    }

    return {
        Increase,
        Decrease,
        Reset
    }

}




        
        
    


    

  
