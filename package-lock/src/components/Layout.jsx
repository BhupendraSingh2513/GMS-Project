import React, { useState } from 'react'
import Sidebar from './layout/Sidebar'
import Header from './layout/Header'
import Footer from './layout/Footer'

const Layout = ({children}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div>
         <div className="min-h-screen bg-slate-50 text-slate-900">
            <div className="flex relative">
             <Sidebar demo={false} isOpen={sidebarOpen} setIsOpen={setSidebarOpen}/>
             <main className="flex-1 p-2 sm:p-3 md:p-6 min-w-0 transition-all duration-300">
                <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)}/>
                <div className="mt-2 sm:mt-4">
                  {children}
                </div>
                <Footer/>
             </main>
            </div>
         </div>
    </div>
  )
}

export default Layout