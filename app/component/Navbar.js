'use client'
import Link from "next/link"
import { useState } from 'react'
import { usePathname } from "next/navigation";
function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname()
    return (<>
        <nav  className="bg-blue-200 shadow-md p-4 border-b border-default sticky w-full top-0 z-9999999">
            <div className="flex justify-between items-center">
                <div className="font-bold text-xl">
               App Routing Demo
                </div>
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 focus:outline-none">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                            )}
                        </svg>
                    </button>
                </div>
                <div className={`flex-col md:flex md:flex-row md:items-center md:gap-4 text-gray-700 
          ${isOpen ? "flex absolute top-16 left-0 w-full bg-blue-400 p-4 border-b" : "hidden"}`}>

                    <Link
                        href="/"
                        className={pathname === '/' ? 'text-blue-600 font-bold' : 'text-gray-500'}
                    >
                        Home
                    </Link>
                    <Link
                        href="/dashboard"
                        className={pathname === '/dashboard' ? 'text-blue-600 font-bold' : 'text-gray-500'}
                    >
                        dashboard
                    </Link>
                    <Link
                        href="/product"
                        className={pathname === '/product' ? 'text-blue-600 font-bold' : 'text-gray-500'}
                    >
                        product
                    </Link>

                </div>
            </div>

        </nav >
    </>)
}
export default Navbar