import React from 'react'
import { useEffect } from 'react'

export const Meszidzs = ({msg,setMsg,error}) => {
      useEffect(() => {
        if (!msg) return
    
        const timer = setTimeout(() => {
          setMsg('')
        },3000)
      
        return () => clearTimeout(timer)
      }, [msg])
      

  return (
    <div className={`alert ${error ? 'alert-error' : 'alert-success'}`}>
      <span>{msg}</span>
    </div>
  )
}
