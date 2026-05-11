import { useState, useEffect } from 'react'
import { createBrowserRouter, RouterProvider, useNavigate, Routes, Route } from "react-router-dom"
import axios from 'axios'
import predictionService from './services/prediction'
// import { HomePage } from "./pages/HomePage"
import Box from './components/Box'
import Loading from './components/Loading.jsx'
import PredictionPage from './pages/PredictionPage'
import PredictionResultsPage from './pages/PredictionResultsPage.jsx'
import PredictionInfographic from './pages/HomePage.jsx'

const App = () => {
  const [hotels, setHotels] = useState([])
  const [rooms, setRooms] = useState([])
  const [selectedHotel, setSelectedHotel] = useState({ id: 158986, name: 'Abams Gili Air' })
  const [selectedRoom, setSelectedRoom] = useState({ id: 350455, name: 'Double Room With Terrace' })
  const [isLoading, setIsLoading] = useState(true)
  const [prediction, setPrediction] = useState([])
  const [hasPredictionChanged, setHasPredictionChanged] = useState(false)
  const [average2026, setAverage2026] = useState({})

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

  useEffect(() => {
      const fetchPrediction = async () => {
        // setIsLoading(true)
        const newPrediction = await predictionService.postPrediction({room_id: selectedRoom.id, property_id: selectedHotel.id})
        console.log('prediction', newPrediction.forecast)
        setPrediction(newPrediction.forecast)
        setHasPredictionChanged(true)
        // setIsLoading(false)
      }
  
      const fetchAverage2026 = async () => {
        const newAverage2026 = await predictionService.getAverage2026(selectedRoom.id)
        console.log('average2026', newAverage2026)
        setAverage2026(newAverage2026)
        // setHasPredictionChanged(true)
      }
      
      fetchAverage2026()
        .catch(console.error)
      fetchPrediction()
        .catch(console.error)

      
      console.log('prediction in app', prediction)
      console.log('average2026 in app', average2026)
      console.log('selectedRoom.id in app', selectedRoom.id)
      console.log('selectedHotel.id in app', selectedHotel.id)
    }, [selectedRoom.id, selectedHotel.id])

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
        <Route path="/" element={<PredictionPage handlePrediction={handlePrediction} hotels={hotels} rooms={rooms} selectedHotel={selectedHotel} selectedRoom={selectedRoom} setSelectedHotel={setSelectedHotel} setSelectedRoom={setSelectedRoom} setHasPredictionChanged={setHasPredictionChanged} />} />
        <Route path="/home" element={<PredictionInfographic hotel={selectedHotel} room={selectedRoom} />} />
        <Route path="/predictionresult" element={<PredictionResultsPage hotel={selectedHotel} room={selectedRoom} prediction={prediction} average2026={average2026} hasPredictionChanged={hasPredictionChanged} />} />
      </Routes>
    </div>
  )
}

export default App