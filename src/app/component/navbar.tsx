
import React from 'react'
function Navbar() {
  return (
    <div className='bg-blue-600 text-white flex justify-between h-15 pt-1 pb-1 pl-10 pr-10 '>
    

    <div className='text-3xl'>
    
       <h1>Page</h1>
    </div>

    <input type="text " placeholder="Search" className=" w-30 rounded-full pt-1 pb-1" />

    

      <p>Download App</p>
      <p>Login/Signin</p>
      <p>About Us</p>
   

    </div>
  )
}

export default Navbar