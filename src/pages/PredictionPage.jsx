import Box from "../components/Box"
import CardFeature from "../components/CardFeature"
import GithubButton from "../components/GithubButton"
import BookButton from "../components/BookButton"
import PhoneButton from "../components/PhoneButton"
import NavigationBar from '../components/NavigationBar'
import TutorialCard from "../components/TutorialCard"
import DividerWithText from "../components/DividerWithText"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { motion } from "framer-motion"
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
              Aplikasi ini adalah platform forecasting prediktif yang dirancang khusus untuk industri perhotelan. Dengan menganalisis data historis secara mendalam, sistem ini membantu manajer properti memprediksi harga kamar yang paling optimal hingga 12 bulan ke depan. Tinggalkan tebakan manual, dan mulailah mengambil keputusan harga berdasarkan data (data-driven) untuk menghadapi tren pasar dan musim liburan di tahun 2027.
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
      <div className="bg-tertiary w-full min-h-screen bg-[image:radial-gradient(#ffffff33_1px,_transparent_1px)] bg-[size:20px_20px] flex flex-col justify-center items-center w-full h-full py-10">
        <div className="flex flex-row bg-tertiary rounded-lg justify-center items-center gap-10 w-2/3 p-10 backdrop-blur-lg">
          <div className="flex flex-col gap-4">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
                alt="Hotel"
                className="w-full h-full object-cover rounded-sm object-center"
              />
              <Card className="rounded-sm bg-surface-container-low">
                <CardContent>
                  <p className="text-on-surface text-justify">Aria Santoso is a 27-year-old front desk supervisor working at The Westin Jakarta who is passionate about hospitality and luxury hotel experiences. Originally from Yogyakarta, she started her career as a hotel intern and gradually worked her way up through hard work and attention to detail. Known for staying calm during stressful situations, Aria enjoys creating memorable experiences for guests and has a soft spot for elegant hotel interiors, signature scents, and cozy lounge music. Outside of work, she loves café hopping, traveling, and making aesthetic content about hotel room setups and hidden staycation spots.</p>
                </CardContent>
              </Card>
            <div className="bg-red-500">sw</div>
            <div className="bg-red-500">sw</div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="bg-red-500">sw</div>
            <div className="bg-red-500">sw</div>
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
      </div>
      </div>
    </div> 
  )
}

export default PredictionPage