import React, { useEffect, useState } from 'react'

const PasswordGenerator = () => {
    const [length,setLength] = useState(8);
    const [isNumberAllowed,setIsNumberAllowed] = useState(false);
    const [isCharAllowed , setIsCharAllowed] = useState(false);
    const [Password ,setPassword] = useState("");
    const [iscopied,setIsCopied] = useState(false)

    function generatePassword(){
       let pass = "";
        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
        if(isNumberAllowed) str +="0123456789"
        if(isCharAllowed) str += "!@#$%^&*?/"

        for(let i = 1;i<=length; i++){
            let char = Math.floor(Math.random() * str.length + 1);
            pass +=str.charAt(char);
            setPassword(pass);
            setIsCopied(false)
        }
    }
    function copyPassword(){
        window.navigator.clipboard.writeText(Password)
        setIsCopied(true);
    }

    useEffect(()=>{
        generatePassword()
    },[length,isCharAllowed,isNumberAllowed])


  return (
    <div className='w-full'>
        
    <div className='flex gap-5 justify-center items-center'>
        <input className='outline-none rounded  p-3 w-full bg-gray-200 text-black' type='text' placeholder='Your Password is Showing Here....' value={Password} readOnly/>
        <button className='w-1/2' onClick={copyPassword}>{iscopied ? "Copied":"Copy Password"}</button>
    </div>
    <div className='flex justify-center items-center gap-4 mt-3'>
        <input type='range' min={8} max={100} value={length} onChange={(e)=>setLength(e.target.value)}/>
        <label>Length ({length})</label>
        <input type='checkbox' onChange={()=> setIsNumberAllowed(prev => !prev)}/>
        <label>Number Allowed</label>
        <input type='checkbox' onChange={()=> setIsCharAllowed(prev => !prev)} />
        <label>Character Allowed</label>
    </div>
    </div>
  )
}

export default PasswordGenerator