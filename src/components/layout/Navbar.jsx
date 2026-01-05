import React from 'react'
import { 
    Sidebar, 
    Star, 
    Search, 
    Command, 
    Sun, 
    RotateCcw, 
    Bell 
} from 'lucide-react'

const Navbar = ({ setisopen }) => {
  return (
    <div className='h-[70px] px-5 lg:px-8 border-b border-[var(--black-10)] flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-10'>
      
      {/* Left: Breadcrumbs & Toggle */}
      <div className='flex items-center gap-4'>
        <button 
            className='p-1 hover:bg-gray-100 rounded-md transition-colors'
            onClick={() => setisopen(prev => !prev)}
        >
            <Sidebar size={20} className="text-gray-600" />
        </button>
        
        <button className='p-1 hover:bg-gray-100 rounded-md transition-colors hidden sm:block'>
            <Star size={20} className="text-gray-400 hover:text-yellow-400 transition-colors" />
        </button>

        <nav className='flex items-center text-sm gap-2 text-[var(--black-40)]'>
            <span>Dashboards</span>
            <span>/</span>
            <span className='text-black font-medium'>Default</span>
        </nav>
      </div>

      {/* Right: Search & Actions */}
      <div className='flex items-center gap-2 lg:gap-4'>
        {/* Search Bar */}
        <div className="relative hidden md:block group">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors" size={16} />
            <input
                type="text"
                className="pl-9 pr-8 py-1.5 bg-[var(--black-50)] focus:bg-[var(--black-10)] transition-all outline-none rounded-lg text-sm w-48 focus:w-64 placeholder:text-gray-400 text-gray-700 border border-transparent focus:border-[var(--black-10)]"
                placeholder="Search"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center text-gray-400">
                <Command size={12} />
                <span className="text-[10px] ml-0.5">/</span>
            </div>
        </div>

        {/* Icons */}
        <div className='flex items-center gap-1'>
            {[Sun, RotateCcw, Bell].map((Icon, idx) => (
                <button key={idx} className='p-2 hover:bg-[var(--black-50)] rounded-full transition-colors text-gray-600'>
                    <Icon size={20} />
                </button>
            ))}
             <button 
                className='p-2 hover:bg-[var(--black-50)] rounded-full transition-colors text-gray-600 lg:hidden'
                onClick={() => setisopen(prev => !prev)}
            >
                <Sidebar size={20} />
            </button>
        </div>
      </div>
    </div>
  )
}

export default Navbar