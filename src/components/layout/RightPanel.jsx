import React from 'react'

const RightPanel = () => {
  return (
    <div className='w-[280px] hidden xl:flex border-l border-[var(--black-10)] flex-col p-6 bg-white shrink-0'>
        <div className="text-sm font-medium mb-4">Notifications</div>
        <div className="flex-1 flex items-center justify-center text-gray-400 text-sm italic">
            No new activities
        </div>
    </div>
  )
}

export default RightPanel