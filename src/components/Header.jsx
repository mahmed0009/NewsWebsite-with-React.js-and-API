import React from 'react'
import '../tailwind.css'
import searchIcon from '../assets/search.svg' 

const Header = (props) => {
  return (
    <div className='bg-black text-white flex justify-between items-center p-3'>
      <div className="logo font-bold text-xl">
        ahmedNews
      </div>
      <div className="searchNews flex items-center bg-white text-black rounded-full px-2">
        <img src={searchIcon} alt="" />
        <input className='outline-0 h-full w-full p-2' type="text" placeholder='Search any news...'
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              props.searchHandler(e.target.value)
            }
          }}
        />
      </div>
    </div>
  )
}

export default Header
