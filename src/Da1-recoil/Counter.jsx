import { useRecoilValue, useSetRecoilState } from "recoil";
import { CounterAtom, even } from "./atoms/CounterAtom";
import { useCounter } from "./CoustomHook/UseCounter";

export function Counter(){

    return <>
    <CurrentCount/>
    </>
        
       
    



    function CurrentCount(){

        const {Increase,Decrease,Reset}=useCounter()

        
         const count=useRecoilValue(CounterAtom);
        const iseven=useRecoilValue(even)

        return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-md w-full">
        
    
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-8">
          Recoil Counter
        </h1>
        
    
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 mb-6 text-center">
          <p className="text-white text-6xl md:text-7xl font-bold">
            {count}
          </p>
        </div>
        
        {/* Even/Odd Status */}
        <div className="text-center mb-8">
          <span className={`inline-block px-6 py-2 rounded-full text-lg font-semibold ${
            iseven 
              ? 'bg-green-100 text-green-800' 
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {iseven ? '✓ EVEN' : '⚡ ODD'}
          </span>
        </div>
        
        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-3">
          <button 
            onClick={Increase}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-lg transition transform hover:scale-105 active:scale-95 shadow-lg"
          >
            + Increment
          </button>
          
          <button 
            onClick={Decrease}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-6 rounded-lg transition transform hover:scale-105 active:scale-95 shadow-lg"
          >
            - Decrement
          </button>
          
          <button 
            onClick= {Reset}
            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-bold py-4 px-6 rounded-lg transition transform hover:scale-105 active:scale-95 shadow-lg"
          >
            ↺ Reset
          </button>
        </div>
        
    
        <p className="text-center text-gray-500 text-sm mt-6">
          Global state with Recoil
        </p>
      </div>
    </div>
  );                
    }


    
    

}