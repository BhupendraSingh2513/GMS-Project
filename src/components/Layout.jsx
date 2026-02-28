import React, { useState } from 'react'
import Sidebar from './layout/Sidebar'
import Header from './layout/Header'
import Footer from './layout/Footer'
import { Menu, X } from 'lucide-react'

const Layout = ({children}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div>
         <div className="min-h-screen bg-slate-50 text-slate-900">
            <div className="flex">
             {/* Mobile sidebar overlay */}
             {sidebarOpen && (
               <div 
                 className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                 onClick={() => setSidebarOpen(false)}
               />
             )}
             
             {/* Sidebar */}
             <div className={`
               ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
               fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
             `}>
               <Sidebar demo={false} onClose={() => setSidebarOpen(false)} />
             </div>
             
             {/* Main content */}
             <main className="flex-1 lg:ml-0">
                <Header onMenuClick={() => setSidebarOpen(true)} />
                <div className="p-4 lg:p-6">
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