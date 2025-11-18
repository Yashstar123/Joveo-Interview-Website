import { useState } from 'react'

import './App.css'
import Section from './components/Section/Section.jsx'
import Card from "./components/Card/Card.jsx"
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav>
        <div className='navPartLeft'>
          <div>1</div>
          <div>Stories</div>
          <div>Our Categories</div>
          <div>Join Us</div>
        </div>

        <div className='navPartRight'>
          <div>5</div>
          <div>6</div>
        </div>
      </nav>

      <Section/>
      <Card/>
    </>
  )
}

export default App
