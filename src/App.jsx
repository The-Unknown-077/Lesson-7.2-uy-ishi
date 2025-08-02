import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Layout from './pages/Layout'
import AddFood from './pages/AddFood'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />} >
          <Route index={true} element={<Home />} />
        </Route>
        <Route path="/addFood" element={<AddFood />} />
      </Routes>
    </>
  )
}

export default App
