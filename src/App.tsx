import './App.css'
import Dialog from './dialog/Dailog'
import { useState } from 'react'

function App() {
  const [open, setopen] = useState(false)

  const handleOpen = () => {
    setopen(true)
  }

  
  const handleClose = () => {
    setopen(false)
  }
  return (
    <div> 
      Hello World!
      <button onClick={handleOpen} className='bg-red-50'>open</button>
      <Dialog open={open} onClose={handleClose}>
        <p>hello dialog </p>
      </Dialog>
    </div>
  )
}

export default App
