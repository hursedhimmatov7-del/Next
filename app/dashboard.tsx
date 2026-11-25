import Link from 'next/link'
import React from 'react'

const Dashboard = () => {
  return (
    <div className='flex items-center gap-5'>
      <Link href={'/'}>Home</Link>
      <Link href={'/product'}>Product</Link>
    </div>
  )
}

export default Dashboard
