import { useState } from 'react'

import './App.css'
import DigitalClock from './DigitalClock'
// import background from './assets/background.jpg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  
    <DigitalClock/>
    </>
  )
}

export default App
