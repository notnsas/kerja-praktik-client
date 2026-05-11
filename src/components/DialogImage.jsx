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
      <Dialog>
        <DialogTrigger className="text-left">
          <CardFeature heading={props.heading} content={props.content} Icon={props.Icon}/>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete your account
              and remove your data from our servers.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default DialogImage