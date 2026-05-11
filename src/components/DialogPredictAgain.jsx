import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import DropDown from "./DropDown" // Added DropDown import
import predictionService from "../services/prediction"
import { useEffect, useState } from "react"

const DialogPredictAgain = (props) => {
  const [rooms, setRooms] = useState([])
  const [open, setOpen] = useState(false)
  
    useEffect(() => {
      const fetchRooms = async () => {
        const rooms = await predictionService.getRooms(props.selectedHotel.id)
        setRooms(rooms)
        props.setSelectedRoom(rooms[0])
      }
      fetchRooms()
        .catch(console.error)
    }, [props.selectedHotel.id])

  console.log('props in dialog predict again', props)
  
  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen} className="w-full flex-row justify-start items-start">
        <DialogTrigger className="text-on-primary-container w-full text-left px-2">
          <p className=''>Predict again?</p>
        </DialogTrigger>
        
        <DialogContent className="z-[100] sm:max-w-md">
          <DialogHeader className="mb-4 flex flex-col items-center text-center">
            <div className="mb-4 flex justify-center">
              <svg
                className="h-12 w-12 text-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M3 3v18h18M7 14l3-3 3 3 4-6"
                />
              </svg>
            </div>
            <DialogTitle className="text-2xl font-bold text-on-surface">
              Prediksi Harga Hotel
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-600">
              Pilih hotel dan kamar untuk melihat prediksi
            </DialogDescription>
          </DialogHeader>

          <form className="space-y-6">
            <DropDown 
              items={props.hotels} 
              formName="Hotel" 
              selected={props.selectedHotel} 
              setSelected={props.setSelectedHotel} 
              setHasPredictionChanged={props.setHasPredictionChanged}
            />
            <DropDown 
              items={rooms} 
              formName="Tipe Kamar" 
              selected={props.selectedRoom} 
              setSelected={props.setSelectedRoom} 
              setHasPredictionChanged={props.setHasPredictionChanged} 
            />
            <button 
              type="submit" 
              onClick={(e) => {
                props.handlePrediction(e, props.selectedHotel, props.selectedRoom)
                setOpen(false)
              }}
              className="w-full bg-primary rounded-lg mt-3 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800"
            >
              Prediksi
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default DialogPredictAgain