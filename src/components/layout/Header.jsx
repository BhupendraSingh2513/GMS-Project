import React, { useState } from 'react'
import { Search, Bell, Menu, X } from "lucide-react";

const Header = ({ onMenuClick }) => {
  const [query, setQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
    
  return (
    <div>
         <header className="flex items-center justify-between gap-4 mb-6 bg-white shadow-sm p-4 lg:p-0 lg:shadow-none">
            {/* Mobile menu button */}
            <button 
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <Menu size={20} />
            </button>

            <div className="flex items-center gap-4 flex-1">
              {/* Search bar - responsive */}
              <div className="hidden md:flex rounded-lg bg-white p-2 shadow-sm items-center gap-3 flex-1 max-w-md">
                <Search size={16} />
                <input 
                  value={query} 
                  onChange={(e) => setQuery(e.target.value)} 
                  placeholder="Search orders, products, customers..." 
                  className="outline-none text-sm flex-1" 
                />
              </div>

              {/* Mobile search button */}
              <button 
                onClick={() => setShowSearch(!showSearch)}
                className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <Search size={20} />
              </button>

              {/* Mobile search bar */}
              {showSearch && (
                <div className="md:hidden absolute top-full left-4 right-4 mt-2 bg-white rounded-lg shadow-lg p-3 z-10">
                  <div className="flex items-center gap-3">
                    <Search size={16} />
                    <input 
                      value={query} 
                      onChange={(e) => setQuery(e.target.value)} 
                      placeholder="Search..." 
                      className="outline-none text-sm flex-1" 
                      autoFocus
                    />
                    <button 
                      onClick={() => setShowSearch(false)}
                      className="p-1 hover:bg-slate-100 rounded"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* Action buttons - hidden on mobile */}
              <div className="hidden lg:flex items-center gap-2 text-sm text-slate-500">
                <button className="px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">Export</button>
                <button className="px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">Filters</button>
              </div>
            </div>

            {/* User profile */}
            <div className="flex items-center gap-2 lg:gap-4">
              <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors">
                <Bell size={18} />
              </button>
              <div className="flex items-center gap-2 lg:gap-3">
                <div className="hidden sm:block text-right">
                  <div className="text-sm font-medium">Aadi Singh</div>
                  <div className="text-xs text-slate-500">Admin</div>
                </div>
                <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-gradient-to-br from-rose-400 to-orange-900 flex items-center justify-center text-white font-semibold text-sm lg:text-base">
                  AS
                </div>
              </div>
            </div>
          </header>
    </div>
  )
}

export default Header