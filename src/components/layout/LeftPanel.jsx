import React from 'react'
import Accordion from '../ui/Accordion'
import { Dashboards, Pages } from '../../data/data'
import { PanelLeftClose, UserCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const LeftPanel = ({ isopen, setisopen }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isopen && (
        <div 
            className="fixed inset-0 bg-black/20 z-10 lg:hidden backdrop-blur-sm"
            onClick={() => setisopen(false)}
        />
      )}

      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ x: isopen ? 0 : '-100%' }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={`fixed lg:sticky top-0 left-0 z-20 h-screen w-[260px] lg:w-[18%] 
                    bg-white border-r border-[var(--black-10)] flex flex-col shrink-0 overflow-y-auto`}
      >
        {/* Header */}
        <div className="p-5 flex items-center justify-between">
            <div className='flex gap-3 items-center'>
                <div className='w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden'>
                    {/* Placeholder user image if svg fails, using icon as fallback */}
                    <UserCircle className="w-full h-full text-gray-400" />
                </div>
                <span className='font-medium text-sm'>Devansh</span>
            </div>
            
            {/* Close button for mobile */}
            <button className='lg:hidden text-gray-500' onClick={() => setisopen(false)}>
                <PanelLeftClose size={20} />
            </button>
        </div>

        {/* Favorites / Recent */}
        <div className='px-4 mt-2'>
            <div className='flex gap-6 mb-2'>
                <button className='text-sm text-[var(--black-40)] hover:text-black transition-colors'>Favorites</button>
                <button className='text-sm text-[var(--black-20)] hover:text-black transition-colors'>Recently</button>
            </div>
            <ul className='flex flex-col gap-1'>
                {['Overview', 'Projects'].map((item) => (
                    <li key={item} className='flex items-center gap-2 px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded-md cursor-pointer group'>
                        <span className='w-1.5 h-1.5 bg-[var(--black-20)] rounded-full group-hover:bg-black transition-colors'></span>
                        {item}
                    </li>
                ))}
            </ul>
        </div>

        {/* Dashboards Section */}
        <div className='px-4 mt-6'>
            <p className='px-2 text-xs font-medium text-[var(--black-40)] uppercase tracking-wider mb-2'>Dashboards</p>
            <Accordion data={Dashboards} defActive={1} />
        </div>

        {/* Pages Section */}
        <div className='px-4 mt-6 mb-10'>
             <p className='px-2 text-xs font-medium text-[var(--black-40)] uppercase tracking-wider mb-2'>Pages</p>
            <Accordion data={Pages} />
        </div>
      </motion.aside>
    </>
  )
}

export default LeftPanel