import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import CardFeature from "./CardFeature"
import { Cpu } from "lucide-react"

const DialogImage = (props) => {
  return (
    <div>
      <Dialog className="min-w-full">
        <DialogTrigger className="text-left">
          <CardFeature heading={props.heading} content={props.content} Icon={props.Icon}/>
        </DialogTrigger>
        <DialogContent className="min-w-[600px]">
          <DialogHeader>
            <DialogTitle>{props.heading}</DialogTitle>
            <DialogDescription>
              {props.content}
            </DialogDescription>
          </DialogHeader>
          <img src={props.src} alt={props.heading} className="w-[1000px] h-auto"/>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default DialogImage