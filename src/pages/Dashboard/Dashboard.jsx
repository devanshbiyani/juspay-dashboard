import React from 'react'
import BarChart from '../../components/ui/Chart'
import StatCard from '../../components/ui/StatCard'

const Dashboard = () => {
  return (
    <div className='p-6 lg:p-8 w-full max-w-[1600px] mx-auto'>
      <h2 className='text-sm font-semibold mb-6 text-black'>eCommerce</h2>

      <div className='flex flex-col xl:flex-row gap-6'>
        
        {/* Left Col: Stats */}
        <div className='flex flex-wrap gap-4 w-full xl:w-1/2'>
            <StatCard 
                title="Customers" 
                value="3,781" 
                change="+11.01%" 
                isPositive={true} 
                bgColor="bg-[var(--blue-prime)]"
                delay={0.1}
            />
            <StatCard 
                title="Orders" 
                value="1,219" 
                change="-0.03%" 
                isPositive={false} 
                bgColor="bg-[var(--blue-light)]"
                delay={0.2}
            />
            <StatCard 
                title="Revenue" 
                value="$695" 
                change="+15.03%" 
                isPositive={true} 
                bgColor="bg-[var(--blue-light)]"
                delay={0.3}
            />
            <StatCard 
                title="Growth" 
                value="30.1%" 
                change="+6.08%" 
                isPositive={true} 
                bgColor="bg-[var(--purple-light)]"
                delay={0.4}
            />
        </div>

        {/* Right Col: Chart */}
        <div className='w-full xl:w-1/2 bg-[var(--blue-light)] rounded-2xl p-4 flex flex-col justify-center'>
            <p className='text-sm font-semibold mb-2 px-2'>Projections</p>
            <BarChart />
        </div>
      </div>

      {/* Example of additional content area to fill screen */}
      <div className="mt-6 w-full h-64 border-2 border-dashed border-gray-100 rounded-2xl flex items-center justify-center text-gray-300">
        Additional Content Section
      </div>
    </div>
  )
}

export default Dashboard