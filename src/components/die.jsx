import React from 'react'

const Die = ({value,isHeld,hold,id}) => {
  return (
        <>
        
        <button onClick={hold} className={`h-17 w-17 font-bold rounded-md text-3xl ${isHeld ? "bg-green-300":"bg-white"} shadow `}>{value}</button>
        </>
        
 
  )
}

export default Die
