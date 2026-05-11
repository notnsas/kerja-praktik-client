import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import Box from "./Box"
const DialogPredictAgain = (props) => {
  console.log('props in dialog predict again', props)
  return (
    <div>
      <Dialog className="w-full flex-row justify-start items-start">
        <DialogTrigger className="text-on-primary-container w-full text-left px-2">
          <p className=''>Predict again?</p>
        </DialogTrigger>
        <DialogContent className="z-[100]">
          {/* <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete your account
              and remove your data from our servers.
            </DialogDescription>
          </DialogHeader> */}
          <Box 
            handlePrediction={props.handlePrediction}
            hotels={props.hotels}
            rooms={props.rooms}
            selectedHotel={props.selectedHotel}
            selectedRoom={props.selectedRoom}
            setSelectedHotel={props.setSelectedHotel}
            setSelectedRoom={props.setSelectedRoom}
            setHasPredictionChanged={props.setHasPredictionChanged}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default DialogPredictAgain