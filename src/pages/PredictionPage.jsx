import Box from "../components/Box"
import CardFeature from "../components/CardFeature"
import GithubButton from "../components/GithubButton"
import BookButton from "../components/BookButton"
import PhoneButton from "../components/PhoneButton"
import NavigationBar from '../components/NavigationBar'
import TutorialCard from "../components/TutorialCard"
import DividerWithText from "../components/DividerWithText"
import { motion } from "motion/react"
import { HotelButtons } from "../components/HotelButton"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
// import Map from 'react-map-gl/maplibre'
// import 'maplibre-gl/dist/maplibre-gl.css'
import {
  Map,
  MapControls,
  MapMarker,
  MarkerContent,
  MarkerLabel,
  MarkerPopup,
  MarkerTooltip
} from "@/components/ui/map"
import { HR } from "flowbite-react"
import { Brain, Cpu } from "lucide-react"

const PredictionPage = (props) => {
  return (
    <div className="flex flex-col items-center w-full h-full">
      <div className="relative w-full h-[250px] md:h-[320px] lg:h-[400px] overflow-hidden">
        {/* 1. Background Image Layer */}
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
          alt="Hotel"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* 2. Optional Dark Overlay (Makes white text pop) */}
        <div className="absolute inset-0 bg-black/40"></div>
        

        {/* 3. Text Overlay Layer */}
        <div className="w-full absolute inset-0 flex flex-col items-center justify-center px-6 py-20 md:py-28 text-center">
          <NavigationBar className='absolute top-0 left-0 right-0 bg-opacity-100 bg-black/15'/>
      
          {/* Title - Using Tailwind's built-in serif font for that elegant look */}
          <h1 className="text-[#f4f2eb] text-4xl md:text-6xl lg:text-7xl font-serif tracking-tight mb-6 max-w-5xl drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]">
            Forecast Your Rates for Optimal Growth
          </h1>
          
          {/* Subtitle - Clean sans-serif, constrained width for readability */}
          <p className="text-[#f4f2eb] text-base md:text-lg lg:text-xl font-sans opacity-90 max-w-3xl leading-relaxed drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]">
            A predictive analytics platform helping hotel managers optimize pricing—harnessing 
            historical trends (2022-2026) and the power of LightGBM to produce precise 2027 
            forecasts for Maximizing Revenue, Dynamic Rate Tuning, and Market Adaptation.
          </p>
        </div>

      </div>
      <div className="flex flex-row justify-center w-2/3 p-10 gap-10 h-fit">
        <Box
          handlePrediction={props.handlePrediction}
          hotels={props.hotels}
          rooms={props.rooms}
          selectedHotel={props.selectedHotel}
          selectedRoom={props.selectedRoom}
          setSelectedHotel={props.setSelectedHotel}
          setSelectedRoom={props.setSelectedRoom}
        />
        <div className="w-[50%] flex flex-col h-full gap-4">
          <div>
            <h2 className="font-bold">Forecasting Harga Kamar Hotel</h2>
            <p className="text-sm text-gray-500 mt-2 text-justify">
              Aplikasi ini adalah platform forecasting prediktif yang dirancang khusus untuk industri perhotelan. Dengan menganalisis data historis secara mendalam, sistem ini membantu manajer properti memprediksi harga kamar yang paling optimal hingga 12 bulan ke depan. Penentuan harga perlu mempertimbangkan data tren pasar dan peningkatan permintaan selama tahun 2027 agar harga yang ditetapkan lebih sesuai dengan kondisi pasar.
            </p>
          </div>
      
          {/* <div className="flex flex-col gap-5"> */}
            <CardFeature heading={"Arsitektur Model"} content={"Menggunakan 12 model untuk meningkatkan stabilitas dan akurasi prediksi."} Icon={Cpu}/>
            <CardFeature heading={"Algoritma Prediksi"} content={"Menggunakan teknologi terkini seperti LightGBM untuk analisis prediktif yang akurat."} Icon={Brain}/>

          {/* </div> */}
          <div className="flex flex-row w-full justify-between">
            <GithubButton className="w-[32%] h-15"/>
            <BookButton className="w-[32%] h-15"/>
            <PhoneButton className="w-[32%] h-15"/>
          </div>
          {/* <HR className='bg-outline-variant' /> */}
        </div>
      </div>
      {/* <div className="bg-red-500 w-50 h-50">sss</div>
      <hr /> */}
      {/* <hr className="w-[98%] border-t-1.5 border-outline-variant mx-20 pb-10" /> */}
      <div className="bg-tertiary w-full min-h-screen bg-[image:radial-gradient(#ffffff33_1px,_transparent_1px)] bg-[size:20px_20px] flex flex-col justify-center items-center h-full py-10">
        
        <h1 className="text-4xl md:text-5xl font-serif text-white pb-6 border-b border-white/20 mb-10">
          Profile Hotel & Tipe Kamar yang Dipilih
        </h1>
        {/* <div className="w-full h-[1px] bg-white/20 my-8" /> */}
        {/* <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
            alt="Hotel"
            className="w-[95%] h-[200px] object-cover rounded-sm object-center"
          /> */}
        <motion.div
          // 1. Definisikan Keadaan Awal (Tersembunyi, sedikit di bawah, agak nge-blur)
          initial={{ opacity: 0, y: 30, scale: 0.98, filter: "blur(5px)" }}
          
          // 2. Definisikan Keadaan Akhir (Muncul sempurna, di posisi asli, blur hilang)
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          
          // 3. Batasi agar animasi hanya jalan sekali pas di-scroll (tidak bolak-balik)
          viewport={{ once: false, amount: 0.3 }}
          
          // 4. Konfigurasi Transisi (Gaya Spring yang smooth dan elastis halus)
          transition={{
            type: "spring",
            stiffness: 80, // Sedikit lambat biar kerasa "berat" dan mewah
            damping: 15,    // Mengontrol 'kembalnya' biar nggak mantul berlebihan
            mass: 1,
            // Sedikit delay biar kerasa lebih natural munculnya
            delay: 0.1, 
            // Menggunakan easing fungsi khusus untuk fallback jika spring gagal
            ease: [0.22, 1, 0.36, 1] 
          }}
          
          // ClassName asli kamu, jangan diubah
          className="flex flex-row bg-tertiary rounded-lg justify-center gap-10 w-2/3 p-10 backdrop-blur-lg"
        >
          <div className="flex flex-col items-center gap-4 w-[70%] h-fit">
            <CardContent className="space-y-1">
              <p className="text-2xl font-bold tracking-tight text-white uppercase">
                Hotel Abams Gili
              </p>
              <div className="h-[2px] w-12 bg-orange-500 rounded-full" />
            </CardContent>
            <p className="text-on-primary text-justify">Aria Santoso is a 27-year-old front desk supervisor working at The Westin Jakarta who is passionate about hospitality and luxury hotel experiences. Originally from Yogyakarta, she started her career as a hotel intern and gradually worked her way up through hard work and attention to detail. Known for staying calm during stressful situations, Aria enjoys creating memorable experiences for guests and has a soft spot for elegant hotel interiors, signature scents, and cozy lounge music. Outside of work, she loves café hopping, traveling, and making aesthetic content about hotel room setups and hidden staycation spots.</p>
            
            <img
            src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
            alt="Hotel"
            className="w-full h-[500px] object-cover rounded-sm object-center"
          />

              {/* <Card className="relative w-full pt-0 bg-primary-container">
                <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
                  alt="Hotel"
                  className="relative z-20 aspect-video w-full object-cover"
                />
                <CardHeader>
                  
                  <CardTitle className="text-on-primary-container">Hotel Gili Trawangan</CardTitle>
                  <CardDescription>
                    <p className="text-on-primary-container text-justify">Aria Santoso is a 27-year-old front desk supervisor working at The Westin Jakarta who is passionate about hospitality and luxury hotel experiences. Originally from Yogyakarta, she started her career as a hotel intern and gradually worked her way up through hard work and attention to detail. Known for staying calm during stressful situations, Aria enjoys creating memorable experiences for guests and has a soft spot for elegant hotel interiors, signature scents, and cozy lounge music. Outside of work, she loves café hopping, traveling, and making aesthetic content about hotel room setups and hidden staycation spots.</p>
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex justify-center bg-secondary-container">
                  <Button className="w-[99%]">View Event</Button>
                </CardFooter>
              </Card> */}
              {/* <Card className="rounded-sm bg-surface-container-low h-fit">
                <CardContent>
                  <p className="text-on-surface text-justify">Aria Santoso is a 27-year-old front desk supervisor working at The Westin Jakarta who is passionate about hospitality and luxury hotel experiences. Originally from Yogyakarta, she started her career as a hotel intern and gradually worked her way up through hard work and attention to detail. Known for staying calm during stressful situations, Aria enjoys creating memorable experiences for guests and has a soft spot for elegant hotel interiors, signature scents, and cozy lounge music. Outside of work, she loves café hopping, traveling, and making aesthetic content about hotel room setups and hidden staycation spots.</p>
                </CardContent>
              </Card> */}
          </div>
          <div className="hidden md:block w-[1px] self-stretch bg-gradient-to-b from-transparent via-white/20 to-transparent mx-4" />
          <div 
            className="flex flex-col w-[30%] gap-4 h-auto overflow-hidden shadow-xl"
          >
            {/* <CardContent className="space-y-1 w-full rounded-sm">
              <p className="text-2xl font-bold tracking-tight text-on-tertiary uppercase text-center">
                Maps
              </p>
  
            </CardContent> */}
            <Card className="h-[48%] p-0 overflow-hidden bg-surface-container-low">
              <CardHeader className="pt-2">
                <CardTitle>Maps</CardTitle>
                <CardDescription>
                  Maps dari hotel gili trawangan
                </CardDescription>
              </CardHeader>
              <Map center={[-74.006, 40.7128]} zoom={11}>
                <MapMarker longitude={-74.006} latitude={40.7128}>
                  <MarkerContent />
                </MapMarker>
                <MapControls />
              </Map>
            </Card>
            <Card className="h-[48%] rounded-sm bg-secondary h-fit pb-0">
               <CardHeader>
                <CardTitle className="text-on-secondary">List Room</CardTitle>
                <CardDescription className="text-on-secondary">
                  List room yang tersedia untuk diprediksi
                </CardDescription>
              </CardHeader>
              <CardContent className="bg-secondary-container py-2">
               <ul className="list-disc space-y-2 pl-5 text-on-secondary-container">
                <li>Hotel Abam</li>
                <li>Hotel Gili</li>
                <li>Grand Palace Hotel</li>
                <li>Ocean View Resort</li>
                <li>Sunset Paradise Hotel</li>
                <li>Royal Garden Inn</li>
                <li>Mountain Breeze Suites</li>
              </ul>
              </CardContent>
            </Card>
            <HotelButtons />
            
          </div>
        {/* <p className="text-[28px] font-jk font-medium tracking-[-0.01em] leading-snug text-on-tertiary">
          Contoh Hasil Prediksi
        </p> */}
        {/* <DividerWithText children={"1"} align="left"/>
        <TutorialCard 
          heading="Langkah 1: Memilih Hotel dan Kamar"
          content="Pertama sebelum prediksi kita akan ada di home terlebih dahulu untuk memilih hotel dan kamar yang ingin diprediksi."
          image_url="static/hal_awal.png"
          isReversed={false}
        />
        <DividerWithText children={"2"}/>
        <TutorialCard 
          heading="Langkah 2: Grafik Prediksi Harga Kamar"
          content="Setelah memilih hotel dan kamar, kita akan diarahkan ke halaman hasil prediksi yang menampilkan grafik interaktif prediksi harga kamar hingga tahun 2027."
          image_url="static/hasil_pred_1.png"
          isReversed={true}
        />
        <DividerWithText children={"3"}/>
        <TutorialCard 
          heading="Langkah 3: Analisis Tren & Hasil Prediksi"
          content="Setelah memilih hotel dan tipe kamar, pengguna akan diarahkan ke halaman hasil prediksi yang menampilkan analisis interaktif tren harga kamar hingga tahun 2027."
          image_url="static/hasil_pred_2.png"
          isReversed={false}
        /> */}
      </motion.div>
      </div>
    </div> 
  )
}

export default PredictionPage