import { useState, useEffect } from 'react'
import { createBrowserRouter, RouterProvider, useNavigate, Routes, Route } from "react-router-dom"
import axios from 'axios'
import predictionService from './services/prediction'
// import { HomePage } from "./pages/HomePage"
import Box from './components/Box'
import Loading from './components/Loading.jsx'
import PredictionPage from './pages/PredictionPage'
import PredictionResultsPage from './pages/PredictionResultsPage.jsx'


// import "tailwindcss"
// import personService from './services/persons'



const App = () => {
  const [hotels, setHotels] = useState('')
  const [rooms, setRooms] = useState('')
  const [selectedHotel, setSelectedHotel] = useState({ id: 163277, name: 'Grand Hyatt Jakarta' })
  const [selectedRoom, setSelectedRoom] = useState({ id: 1, name: 'Deluxe Room' })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchHotels = async () => {
      setIsLoading(true)
      const hotels = await predictionService.getHotels()
      console.log('hotels', hotels)
      console.log('hotels 0', hotels[0])
      setHotels(hotels)
      setSelectedHotel(hotels[0])
      setIsLoading(false)
    }
    fetchHotels()
      .catch(console.error)
  }, [])

  useEffect(() => {
    const fetchRooms = async () => {
      console.log('sel hotel id ', selectedHotel.id)
      const rooms = await predictionService.getRooms(selectedHotel.id)
      console.log('rooms', rooms)
      setRooms(rooms)
      setSelectedRoom(rooms[0])
    }
    fetchRooms()
      .catch(console.error)
  }, [selectedHotel.id])

  console.log('selectedhotel', selectedHotel)
  const navigate = useNavigate()
  const handlePrediction = (e, newHotel, newRoom) => {
    e.preventDefault()
    console.log("handle click")
    setSelectedHotel(newHotel)
    setSelectedRoom(newRoom)
    navigate("/predictionresult")
  }

  if (isLoading) {
    return (
      <div>
        <Loading text="Loading hotels..." />
      </div>
    )
  }

  return (
    <div>
      <Routes> 
        <Route path="/" element={<PredictionPage handlePrediction={handlePrediction} hotels={hotels} rooms={rooms} selectedHotel={selectedHotel} selectedRoom={selectedRoom} setSelectedHotel={setSelectedHotel} setSelectedRoom={setSelectedRoom}/>} />
        <Route path="/predictionresult" element={<PredictionResultsPage hotel={selectedHotel} room={selectedRoom} />} />
      </Routes>
    </div>
  )
}

export default App