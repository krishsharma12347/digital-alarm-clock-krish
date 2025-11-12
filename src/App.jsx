import { useState } from 'react'
import DigitalClock from './component/DigitalClock'
import './App.css'
import Footer from './component/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <DigitalClock/>
    <Footer />
    </>
  )
}

export default App
