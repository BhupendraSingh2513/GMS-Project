import React, { useState } from 'react'
import { Search, Bell, Menu } from "lucide-react";

const Header = ({ onMenuClick }) => {
  const [query, setQuery] = useState("");
  const [showMobileSearch, setShowMobileSearch] = useState(false);
    
  return (
    <div>
         <header className="flex items-center justify-between gap-2 md:gap-4 mb-4 md:mb-6">
            {/* Mobile Menu Button */}
            <button 
              onClick={onMenuClick}
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>

            <div className="flex items-center gap-2 md:gap-4 flex-1">
              {/* Search Bar */}
              <div className="rounded-lg bg-white p-2 shadow-sm flex items-center gap-3 flex-1 max-w-md">
                <Search size={16} className="text-slate-400 flex-shrink-0" />
                <input 
                  value={query} 
                  onChange={(e) => setQuery(e.target.value)} 
                  placeholder="Search..." 
                  className="outline-none text-sm w-full min-h-[32px]" 
                />
              </div>

              {/* Desktop Action Buttons */}
              <div className="hidden lg:flex items-center gap-2 text-sm text-slate-500">
                <button className="px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">Export</button>
                <button className="px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">Filters</button>
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
              <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors relative min-h-[44px] min-w-[44px] flex items-center justify-center">
                <Bell size={18} />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
              </button>
              
              {/* User Profile - Responsive */}
              <div className="flex items-center gap-2 md:gap-3">
                <div className="hidden md:block text-right">
                  <div className="text-sm font-medium">Priyanshu Gautam</div>
                  <div className="text-xs text-slate-500">Admin</div>
                </div>
                <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-gradient-to-br from-rose-400 to-orange-900 flex items-center justify-center text-white font-semibold text-sm md:text-base">
                  PG
                </div>
              </div>
            </div>
          </header>
    </div>
  )
}

export default Header