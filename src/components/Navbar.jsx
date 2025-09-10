import React from 'react'

export default function Navbar({dark, setDark}) {
  return (
    <header className='mt-5'>
        <div className='container mx-auto flex items-center justify-between'>

            <div className='ml-3 text-xl'>Time Blocks</div>

            {

                dark 
                ? <button onClick={()=>setDark(false)} className='flex items-center bg-gray-100 dark:bg-gray-800 dark:text-white px-4 py-1'>Light</button>
                
                : <button onClick={()=>setDark(true)} className='flex items-center bg-gray-100 px-4 py-1'>Dark</button>
                 
            }

        </div>
    </header>
  )
}
