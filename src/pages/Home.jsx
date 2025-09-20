import React from 'react'
import Products from '../components/Products'

const Home = () => {
  return (
    <div className=''>
      <h1 className='text-center mt-4 text-3xl'>Welcome to the redux-toolkit Home</h1>
      <section>

        <Products/>
        
      </section>
    </div>
  )
}

export default Home