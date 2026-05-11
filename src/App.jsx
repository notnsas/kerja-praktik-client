import { useState, useEffect } from 'react'
import { createBrowserRouter, RouterProvider, useNavigate, Routes, Route } from "react-router-dom"
import axios from 'axios'
import predictionService from './services/prediction'
import jsPDF from "jspdf"
import { toJpeg } from "html-to-image" // Swapped toJpeg
// import { HomePage } from "./pages/HomePage"
import Box from './components/Box'
import Loading from './components/Loading.jsx'
import PredictionInfographic from './components/PredictionInfographic'
import PredictionPage from './pages/PredictionPage'
import PredictionResultsPage from './pages/PredictionResultsPage.jsx'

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
      const newPrediction = await predictionService.postPrediction({room_id: selectedRoom.id, property_id: selectedHotel.id})
      console.log('prediction', newPrediction.forecast)
      setPrediction(newPrediction.forecast)
      setHasPredictionChanged(true)
    }

    const fetchAverage2026 = async () => {
      const newAverage2026 = await predictionService.getAverage2026(selectedRoom.id)
      console.log('average2026', newAverage2026)
      setAverage2026(newAverage2026)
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
    console.log('newHotel', newHotel)
    console.log('newRoom', newRoom)
    navigate("/predictionresult", {
      state: {
        hotel: newHotel,
        room: newRoom,
        hasPredictionChanged: false,
      }
    })
  }

  const downloadPDF = async () => {
    const element = document.getElementById("infographic")

    try {
      // 1. Switch to JPEG and add compression quality
      const imgData = await toJpeg(element, {
        pixelRatio: 1.5, // Dropped from 2 to 1.5 (still sharp, but much smaller)
        quality: 0.85,   // 85% JPEG quality (huge file size savings)
        backgroundColor: '#ffffff',
        width: element.offsetWidth,
        height: element.offsetHeight,
      })

      const pdfWidth = 210
      const pdfHeight = (element.offsetHeight * pdfWidth) / element.offsetWidth

      // 2. Turn on jsPDF compression
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [pdfWidth, pdfHeight],
        compress: true // Compresses the final PDF wrapper
      })

      // 3. Add the image as a JPEG instead of PNG
      pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight)
      pdf.save(`${selectedHotel.name.replace(/\s+/g, '_')}_Infographic.pdf`)
      
    } catch (err) {
      console.error("Error generating PDF:", err)
    }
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
      <PredictionInfographic hotel={selectedHotel} room={selectedRoom} downloadPDF={downloadPDF} />
      <Routes> 
        <Route path="/" element={<PredictionPage handlePrediction={handlePrediction} hotels={hotels} rooms={rooms} selectedHotel={selectedHotel} selectedRoom={selectedRoom} setSelectedHotel={setSelectedHotel} setSelectedRoom={setSelectedRoom} setHasPredictionChanged={setHasPredictionChanged} downloadPDF={downloadPDF}/>} />
        <Route 
          path="/predictionresult" 
          element={<PredictionResultsPage 
            hotel={selectedHotel} 
            room={selectedRoom} 
            prediction={prediction} 
            average2026={average2026} 
            hasPredictionChanged={hasPredictionChanged} 
            handlePrediction={handlePrediction}
            rooms={rooms}
            hotels={hotels}
            selectedHotel={selectedHotel}
            selectedRoom={selectedRoom}
            setSelectedHotel={setSelectedHotel}
            setSelectedRoom={setSelectedRoom}
            setHasPredictionChanged={setHasPredictionChanged}/>} />
      </Routes>
    </div>
  )
}

export default App