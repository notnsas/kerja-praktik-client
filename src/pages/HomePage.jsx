import { useState, useEffect } from 'react'
import predictionService from '../services/prediction'
import jsPDF from "jspdf"
import { toPng } from "html-to-image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Download, Star, TrendingUp, TrendingDown } from "lucide-react"

import NavigationBar from '../components/NavigationBar'
import ChartLineInteractive from '../components/ChartLineInteractive'
import Loading from '../components/Loading'

const PredictionInfographic = (props) => {
  const [prediction, setPrediction] = useState([])
  const [average2026, setAverage2026] = useState({})
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!props.room?.id || !props.hotel?.id) return;

    const fetchPrediction = async () => {
      setIsLoading(true)
      const newPrediction = await predictionService.postPrediction({
        room_id: props.room.id, 
        property_id: props.hotel.id
      })
      setPrediction(newPrediction.forecast)
      setIsLoading(false)
    }

    const fetchAverage2026 = async () => {
      const newAverage2026 = await predictionService.getAverage2026(props.room.id)
      setAverage2026(newAverage2026)
    }

    fetchAverage2026().catch(console.error)
    fetchPrediction().catch(console.error)
  }, [props.room?.id, props.hotel?.id])

  // Calculations for the trend card
  const thisYearPrice = average2026?.average_price_idr || 0;
  const nextYearPrice = prediction.length > 0 
    ? prediction.reduce((sum, item) => sum + item.prediction, 0) / prediction.length 
    : 0;
  
  const percentageChange = thisYearPrice 
    ? (((nextYearPrice - thisYearPrice) / thisYearPrice) * 100).toFixed(1) 
    : 0;
  const isGrowth = percentageChange > 0;

  const downloadPDF = async () => {
    const element = document.getElementById("infographic")

    try {
      // Force it to capture the exact offset height/width
      const imgData = await toPng(element, {
        pixelRatio: 2, 
        backgroundColor: '#ffffff',
        width: element.offsetWidth,
        height: element.offsetHeight,
      })

      const pdfWidth = 210 // Standard width (mm)
      const pdfHeight = (element.offsetHeight * pdfWidth) / element.offsetWidth

      // MAGIC TRICK: Create a custom PDF size so nothing gets cut off the bottom!
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [pdfWidth, pdfHeight]
      })

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight)
      pdf.save(`${props.hotel.name.replace(/\s+/g, '_')}_Infographic.pdf`)
    } catch (err) {
      console.error("Error generating PDF:", err)
    }
  }

  if (isLoading || !props.hotel || !props.room) {
    return (
      <div className="min-h-screen bg-background text-on-background">
        <NavigationBar />
        <Loading text="Generating Forecast Infographic..." />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-on-background">
      <NavigationBar />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center w-full py-10"
      >
        {/* --- Action Bar --- */}
        <div className="w-full max-w-4xl flex justify-between items-end mb-6 px-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-on-surface">Executive Forecast Report</h2>
            <p className="text-sm text-on-surface-variant">Review and download your 2027 prediction</p>
          </div>
          <Button onClick={downloadPDF} className="gap-2 bg-primary hover:bg-primary/90 text-on-primary shadow-sm">
            <Download size={16} />
            Download PDF
          </Button>
        </div>

        {/* --- INFOGRAPHIC CONTAINER --- */}
        <div 
          id="infographic" 
          className="w-full max-w-4xl shadow-xl rounded-2xl p-10 border border-outline-variant bg-surface"
          style={{ backgroundColor: '#ffffff' }} 
        >
          
          {/* Header Section */}
          <div className="text-center mb-10 border-b border-outline-variant pb-6">
            <h1 className="text-4xl font-serif font-bold text-primary uppercase tracking-wide">
              2027 Price Forecast Report
            </h1>
            <p className="text-xl text-on-surface mt-3 font-medium flex items-center justify-center gap-3">
              <span>{props.hotel.name}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
              <span className="text-on-surface-variant">{props.room.name}</span>
            </p>
            <p className="text-sm text-on-surface-variant mt-3">
              Generated on {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Top Summary Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            
            {/* Property Details Custom Card */}
            <div>
              <div className="w-full bg-surface-container-lowest rounded-2xl border border-outline-variant overflow-hidden flex flex-col shadow-sm h-full">
                <div className="bg-surface-container-low px-6 py-4 border-b border-outline-variant">
                   <h3 className="text-xs font-bold text-primary uppercase tracking-wider">
                    Property Details
                  </h3>
                </div>
                <img 
                  src={props.hotel.image_link} 
                  alt={props.hotel.name} 
                  className="w-full h-48 object-cover border-b border-outline-variant" 
                />
                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="text-xl font-bold text-on-surface mb-2">{props.hotel.name}</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-6 line-clamp-4">
                    {props.hotel.description}
                  </p>
                  <div className="mt-auto flex justify-between items-center pt-4 border-t border-outline-variant">
                    <div className="flex items-center gap-1.5 text-orange-500 font-medium bg-orange-50 px-2.5 py-1 rounded-md border border-orange-200">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm">{props.hotel.rating}</span>
                    </div>
                    <span className="text-sm font-semibold text-on-surface">
                      {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(thisYearPrice)}<span className="text-on-surface-variant font-normal">/malam</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Market Trend Projection Custom Card */}
            <div>
              <div className="w-full bg-surface-container-lowest rounded-2xl border border-outline-variant flex flex-col shadow-sm h-full">
                <div className="bg-surface-container-low px-6 py-4 border-b border-outline-variant">
                   <h3 className="text-xs font-bold text-primary uppercase tracking-wider">
                    Market Trend Projection
                  </h3>
                </div>
                <div className="p-8 flex flex-col h-full">
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-sm font-medium text-on-surface-variant">2027 Average Forecast</span>
                    <span className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm ${isGrowth ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-rose-100 text-rose-700 border border-rose-200'}`}>
                      {isGrowth ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                      {isGrowth ? 'Growth' : 'Decline'}
                    </span>
                  </div>

                  <div className="mb-8">
                    <h2 className="text-4xl font-bold text-on-surface mb-2 tracking-tight">
                      {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(nextYearPrice)}
                    </h2>
                    <p className="text-sm text-on-surface-variant">
                      from {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(thisYearPrice)} this year
                    </p>
                  </div>

                  <div className="mt-auto bg-surface rounded-xl p-5 border border-outline-variant shadow-inner">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-medium text-on-surface">Predicted change</span>
                      <span className={`text-sm font-bold ${isGrowth ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {isGrowth ? '+' : ''}{percentageChange}%
                      </span>
                    </div>
                    <div className="w-full bg-surface-container-high rounded-full h-2.5 overflow-hidden border border-outline-variant/50">
                      <div 
                        className={`h-full rounded-full ${isGrowth ? 'bg-emerald-500' : 'bg-rose-500'}`} 
                        style={{ width: `${Math.min(Math.abs(percentageChange), 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Middle Section: The Graph */}
          <div className="mb-10 w-full bg-surface-container-lowest rounded-2xl border border-outline-variant shadow-sm overflow-hidden">
            <div className="bg-surface-container-low px-6 py-4 border-b border-outline-variant">
                <h3 className="text-xs font-bold text-primary uppercase tracking-wider">
                12-Month Price Trajectory
              </h3>
            </div>
            <div className="w-full p-6 bg-white">
              {/* Ensure your ChartLineInteractive can fit within this block */}
              <ChartLineInteractive chartData={prediction} />
            </div>
          </div>

          {/* Bottom Section: HTML Table */}
          <div className="w-full bg-surface-container-lowest rounded-2xl border border-outline-variant shadow-sm">
            <div className="bg-surface-container-low px-6 py-4 border-b border-outline-variant rounded-t-2xl">
              <h3 className="text-xs font-bold text-primary uppercase tracking-wider">
                Forecast Breakdown
              </h3>
            </div>
            {/* NOTE: Removed overflow-hidden here to prevent PDF clipping */}
            <div className="p-0">
              <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-surface-container-lowest text-on-surface-variant border-b border-outline-variant">
                  <tr>
                    <th className="px-8 py-5 font-bold uppercase tracking-wider">Month</th>
                    <th className="px-8 py-5 font-bold text-right uppercase tracking-wider">Predicted Price (IDR)</th>
                  </tr>
                </thead>
                <tbody className="bg-surface">
                  {prediction?.map((row, idx) => (
                    <tr key={idx} className="hover:bg-surface-container-lowest transition-colors border-b border-outline-variant last:border-0">
                      <td className="px-8 py-4 font-medium text-on-surface">
                        {row.month}
                      </td>
                      <td className="px-8 py-4 font-bold text-primary text-right">
                        {new Intl.NumberFormat("id-ID", {
                          style: "currency",
                          currency: "IDR",
                        }).format(row.prediction)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-6 border-t border-outline-variant text-center">
            <p className="text-xs text-on-surface-variant font-mono tracking-wide">
              Powered by LightGBM Predictive Analytics • Data represents algorithmic forecasts and not guaranteed market rates.
            </p>
          </div>

        </div>
      </motion.div>
    </div>
  )
}

export default PredictionInfographic