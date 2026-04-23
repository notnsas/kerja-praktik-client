import { useState, useEffect } from 'react'
import axios from 'axios'
import Box from './components/Box'
// import "tailwindcss"
// import personService from './services/persons'

const App = () => {
  // const [persons, setPersons] = useState([])
  // const [newName, setNewName] = useState('')
  // const [newNumber, setNewNumber] = useState('')
  // const [filt, setfilt] = useState('')
  // const [notifMessage, setNotifMessage] = useState(null)
  // const [messageType, setMessageType] = useState("notif")
  
  // useEffect(() => {
  //   personService.getAll().then((initialPersons) => {
  //     setPersons(initialPersons)
  //   })
  // }, [])
  // console.log('render', persons.length, 'persons')

  const tests = []

  return (
    <div>
      <h1 className="text-3xl font-bold underline">
      Hello world!
      </h1>
      <Box />
    </div>
  )
}

export default App