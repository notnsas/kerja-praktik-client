import { Card, CardContent } from "@/components/ui/card"

const CardFeature = ({heading, content, Icon}) => {
  return (
    <div className="space-y-3 p-1">
      <Card className="bg-surface-container-low">
        <CardContent className="flex gap-3 px-4 py-2">
          <Icon />
          <div>
            <p className="font-medium">{heading}</p>
            <p className="text-sm text-muted-foreground">
              {content}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default CardFeature