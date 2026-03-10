import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TicketNum from './TicketNum'
import Ticket from './Ticket'
import Lottery from './Lottery'
import { sum } from './genHelper'
import Form from './Form'
import Counter from './useEffect'

function App() {
//  let wincondition =(ticket)=>{
//   return sum(ticket)===15
//  }


  return (
    <>
    <Counter/>
 {/* <Lottery wincondition={wincondition}/> */}
    </>
  )
}

export default App
