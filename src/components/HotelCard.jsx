import { Star } from "lucide-react";
import { Box, Card, Inset, Text, Strong } from "@radix-ui/themes";

const HotelCard = ({ hotel, average2026 }) => {
  console.log("hotel.image_link", hotel.image_link);
  
  return (
    <Box
      className="bg-surface-container-low rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
      style={{
        width: "100%",
        height: "100%", // match table height container
        maxWidth: "360px",
      }}
    >
      <Card size="3" className="p-0 h-full">
        {/* Image */}
        <div className="h-1/2">
          <img
            // src="https://images.unsplash.com/photo-1617050318658-a9a3175e34cb?auto=format&fit=crop&w=1200&q=80"
            src={hotel.image_link}
            alt="Hotel"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col justify-between h-1/2">
          <div className="space-y-3">
            <Text as="p" size="5" weight="bold">
              {hotel.name}
            </Text>

            <Text className="text-justify" as="p" size="3" color="gray">
              {hotel.description}
            </Text>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-4">
            <Text size="3" weight="medium" className="flex items-center gap-1">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
              {hotel.rating}
            </Text>

            <Text size="3" color="gray">
              {new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
              }).format(average2026.average_price_idr)}/malam
            </Text>
          </div>
        </div>
      </Card>
    </Box>
  );
};

export default HotelCard