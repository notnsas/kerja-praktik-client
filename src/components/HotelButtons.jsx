import { Button } from "@/components/ui/button"
import { MapPin, ExternalLink } from "lucide-react"

const HotelButtons = (props) => {
  console.log('mapsUrl', props.mapsUrl)
  return (
    <div className="flex flex-row items-center gap-4 h-[7%] w-full">
      {/* Google Maps Button */}
      <Button 
        variant="secondary" 
        className="flex-1 gap-2 h-full rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-700 border border-transparent hover:border-blue-200 transition-all active:scale-95"
        onClick={() => window.open(props.mapsUrl, "_blank")}
      >
        <MapPin className="w-4 h-4 text-blue-600" />
        <span className="font-semibold">Maps</span>
      </Button>

      {/* Booking.com Button */}
      <Button 
        className="flex-1 gap-2 h-full rounded-lg bg-primary hover:bg-[#00224f] text-white shadow-lg shadow-blue-900/20 active:scale-95 transition-all"
        onClick={() => window.open(props.bookingUrl, "_blank")}
      >
        <ExternalLink className="w-4 h-4 text-yellow-400" />
        <span className="font-bold">Booking</span>
      </Button>
    </div>
  )
}

export default HotelButtons