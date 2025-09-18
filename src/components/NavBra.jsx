import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const NavBra = () => {

    const [isOpen , setIsOpen] = useState(false)
const [openDropdown, setOpenDropdown] = useState(null);

    const toggleMenu = () =>{
        setIsOpen(!isOpen)   
    }

  return (
    <nav >
        <div className="navBar-conten h-[90px] shadow-2xl flex justify-between px-5 ">
            <div className="logo-content flex items-center h-full ">
                    <img src="https://booyoungtown.com/photo/logo/1728361874logo-footer.png" alt="" className='w-[100px]' />
            </div>


            {/* desk top */}
            <div className="page-content items-center hidden lg:flex">
                <ul className='desktop_view flex gap-5 text-lg font-bold  '>

                    <li className='flex flex-col items-center '>

                        <Link to="/" className='flex  items-center my-auto'>Home</Link>
                        <div className="border_hover "></div>
                        
                    </li>

                 <li className='flex flex-col items-center '>
                        <span className='flex  items-center my-auto'>About</span>
                        
                        <ul>
                        <Link to="/about/message">Message</Link>
                        <Link to="/about/factsheet">Factsheet</Link>
                        <Link to="/about/enviroment">Environment</Link>
                        </ul>
                        <div className="border_hover "></div>
                        
                    </li> 
                    <li className='flex flex-col items-center '>
                        <span className='flex  items-center my-auto'>Residential</span>
  
                        <ul>
                            <Link to="/residential/building"> Building</Link>
                            <Link to="/residential/unit_type">Unit Type</Link>
                            <Link to="/residential/unit_vr">Unit VR</Link>
                            <Link to="/residential/wide_area_vr">Wide Area VR</Link>

                        </ul>
                        <div className="border_hover "></div>
                        
                    </li>
                     <li className='flex flex-col items-center '>
                        <span className='flex  items-center my-auto'>Commercial</span>
                        
                        <ul>
                        <Link to="/commercial/booyoung_town_mall">Booyoung Town Mall</Link>

                        </ul>
                        <div className="border_hover "></div>
                        
                    </li>

                    <li className='flex flex-col items-center '>
                        <Link to="/contactUs" className='flex  items-center my-auto'>Contact Us</Link>
                        <div className="border_hover "></div>
                    </li>

                </ul>
            </div>


            {/* mobile view */}
            <div className="left-content flex items-center ">
                <ul className='flex gap-3 languese'>
                    <li>Khmer</li>
                    <li>English</li>
                </ul>

                <div className="lit-content px-3 lg:hidden flex">
                    <button onClick={toggleMenu}>
                        {!isOpen ? <i className="fa-solid fa-bars drop_btn"></i> : <i className="fa-solid fa-xmark"></i>}
                    </button>
                </div>
            </div>

        </div>
        
        
         <div className={`page-content items-center lg:hidden w-full absolute z-40 dropdown bg-white
               ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
                    <ul className="flex flex-col text-lg font-bold p-4 w-[75%] mx-auto dropdown_list ">
                                    <Link className='py-2 border-2 hover:bg-slate-100' onClick={()=>setIsOpen(false)} to="/">Home</Link> 
                                    {/* <Link className='py-2 border-2 hover:bg-slate-100' onClick={()=>setIsOpen(false)} to="/about">About</Link>  */}
                                 <li className="border-2 flex flex-col">
                                            <div className="flex justify-between items-center">
                                                <div
                                                className="py-2 block flex-1 hover:bg-slate-100"
                                                >
                                                About
                                                </div>

                                                <button className="px-4" onClick={() =>setOpenDropdown(openDropdown === "current" ? null : "current")}>
                                                +
                                                </button>
                                            </div>

                                            {/* Conditional Dropdown row */}
                                            {openDropdown === "current" && (
                                                <div className="border-2">
                                                    <div className="hover:bg-slate-100 py-2 px-4">
                                                    <Link
                                                        className="block"
                                                        to="/about/message"
                                                        onClick={() => setOpenDropdown(null)}
                                                    >
                                                        Message
                                                    </Link>
                                                    </div>
                                                    <div className="hover:bg-slate-100 py-2 px-4">
                                                    <Link
                                                        className="block"
                                                        to="/about/factsheet"
                                                        onClick={() => setOpenDropdown(null)}
                                                    >
                                                        FactSheet
                                                    </Link>
                                                    </div>
                                                     <div className="hover:bg-slate-100 py-2 px-4">
                                                        <Link className='block' to="/about/enviroment"
                                                        onClick={()=>setIsOpen(false)}
                                                        >
                                                        Enviroment
                                                        </Link>

                                                    </div>

                                                </div>
                                                )}

                                            </li>



                                    <li>
                                        <div className="flex justify-between items-center">
                                            <div className="py-2 block flex-1 hover:bg-slate-100 border-2">
                                            Residential
                                            </div>
                                            <button
                                            className="px-4"
                                            onClick={() =>
                                                setOpenDropdown(openDropdown === "residential" ? null : "residential")
                                            }
                                            >
                                            +
                                            </button>
                                        </div>

                                        {openDropdown === "residential" && (
                                            <div className="border-2">
                                            <div className="flex justify-between items-center">
                                                <Link
                                                className="py-2 block flex-1 hover:bg-slate-100"
                                                onClick={() => setIsOpen(false)}
                                                to="/residential/building"
                                                >
                                                Building
                                                </Link>
                                            </div>
                                            <div className="flex justify-between items-center">
                                               <Link  className="py-2 block flex-1 hover:bg-slate-100"
                                               onClick={()=>setIsOpen(false)}
                                               to="/residential/unit_type"
                                               >Unit Type</Link>
                                            </div>
                                            <div className="flex justify-between items-center">
                                               <Link  className="py-2 block flex-1 hover:bg-slate-100"
                                               onClick={()=>setIsOpen(false)}
                                               to="/residential/wide_area_vr"
                                               >
                                                Wide area AR
                                               </Link>
                                            </div>
                                            
                                           
                                            </div>
                                        )}
                                        </li>

                                   
                                    <li className="border-2 flex flex-col">
                                            <div className="flex justify-between items-center">
                                                <Link
                                                className="py-2 block flex-1 hover:bg-slate-100"
                                                to="/commercial/booyoung_town_mall"
                                                onClick={() => setIsOpen(false)}
                                                >
                                                Commercial
                                                </Link>

                                                <button
                                                className="px-4"
                                                onClick={() =>
                                                    setOpenDropdown(openDropdown === "commercial" ? null : "commercial")
                                                }
                                                >
                                                +
                                                </button>
                                            </div>

                                        
                                            {openDropdown === "commercial" && (
                                                <div className="hover:bg-slate-100 py-2 px-4 border-2">
                                                <Link
                                                    className="block"
                                                    to="/commercial/booyoung_town_mall"
                                                    onClick={() => setOpenDropdown(null)}
                                                >
                                                    Booyoung Town Mall
                                                </Link>
                                                
                                                </div>
                                            )}
                                           
                                            </li>
                                 
                                    <Link className='py-2 border-2 hover:bg-slate-100'  onClick={()=>setIsOpen(false)} to="/contactUs">Contact us</Link>
                   </ul>
                </div>

    </nav>
  )
}

export default NavBra
