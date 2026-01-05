import React from 'react'
import { ArrowUp, ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'

const StatCard = ({ title, value, change, isPositive, bgColor, delay }) => {
  return (
    <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: delay }}
        whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)" }}
        className={`p-6 rounded-2xl ${bgColor} flex-1 min-w-[200px] cursor-default transition-shadow`}
    >
      <p className='text-sm text-gray-700 font-medium mb-2'>{title}</p>
      <div className='flex items-center justify-between'>
        <h3 className='text-2xl font-semibold text-gray-900'>{value}</h3>
        <div className='flex items-center gap-1 text-xs font-medium'>
            <span className={isPositive ? '' : 'text-gray-600'}>{change}</span>
            {isPositive ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
        </div>
      </div>
    </motion.div>
  )
}

export default StatCard