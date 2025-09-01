import { useState } from 'react'

import './App.css'

import URLShortener from './URL'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
     
     <URLShortener></URLShortener>
    </>
  )
}

export default App
