import React from 'react'
import { FaSearch } from "react-icons/fa";
import { VscClearAll } from "react-icons/vsc";


export const SearchFrom = ({searchText, setSearchText, HandelSearch,HandelClear}) => {

  return (
    <label className="input text-white">
        <input type="search" required placeholder="Search" value={searchText} onChange={(e) => setSearchText(e.target.value)}/>
        <button className='btn btn-ghost btn-circle' onClick={HandelSearch} disabled={searchText.trim().length == 0}> 
             <FaSearch />
        </button>

        {searchText &&
            <button title='Keresés törlése' className='btn btn-ghost bg-red-400 'onClick={HandelClear}>
                <VscClearAll className='text-black' size={18}/>
            </button>
        }
    </label>
  )
}
