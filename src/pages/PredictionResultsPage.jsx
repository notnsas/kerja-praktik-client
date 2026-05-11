import { useState, useEffect } from 'react'
import predictionService from '../services/prediction'
import * as XLSX from "xlsx"
import { motion } from "framer-motion"
import { HR } from "flowbite-react"
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { Spinner } from 'flowbite-react'
import DialogPredictAgain from '../components/DialogPredictAgain'
import ChartLineInteractive from '../components/ChartLineInteractive'
import NavigationBar from '../components/NavigationBar'
import DataTableViewOptions from '../components/DataTableViewOptions'
import HotelCard from '../components/HotelCard'
import PriceTrendCard from '../components/PriceTrendCard';
import Loading from '../components/Loading'

// 1. Define your columns
// This tells the table exactly how to read your data and what to name the headers
const columns = [
  {
    accessorKey: "month",
    header: "Month",
    // This ID is what shows up in your DataTableViewOptions dropdown!
    // id: "Date", 
  },
  {
    accessorKey: "prediction",
    header: "Predicted Price",
    // id: "Prediction",
    // Custom formatting so the raw number looks like $685,855.53
    cell: ({ row }) => {
      
      const amount = parseFloat(row.getValue("prediction"))
      const formatted = amount ? new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
      }).format(amount) : "N/A"

      return <div className="text-left font-medium bg-surface-container-low">{formatted}</div>
    },
  },
]

const PredictionResultsPage = (props) => {
  const [prediction, setPrediction] = useState([])
  const [average2026, setAverage2026] = useState({})
  const [columnVisibility, setColumnVisibility] = useState({})
  const [isLoading, setIsLoading] = useState(true)

  // room_id:"462634", property_id:"163277"
  console.log('props hotel', props.hotel.id)
  console.log('props room', props.room.id)

  if (!props.hasPredictionChanged) {
    useEffect(() => {
      const fetchPrediction = async () => {
        setIsLoading(true)
        const newPrediction = await predictionService.postPrediction({room_id:props.room.id, property_id:props.hotel.id})
        console.log('prediction', newPrediction.forecast)
        setPrediction(newPrediction.forecast)
        setIsLoading(false)
      }

      const fetchAverage2026 = async () => {
        const newAverage2026 = await predictionService.getAverage2026(props.room.id)
        console.log('average2026', newAverage2026)
        setAverage2026(newAverage2026)
      }

      fetchAverage2026()
        .catch(console.error)
      fetchPrediction()
        .catch(console.error)
    }, [])
  } else {
    useEffect(() => {
      setPrediction(props.prediction)
      setAverage2026(props.average2026)
      setIsLoading(false)
    }, [])
  }

  const table = useReactTable({
    data: prediction || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      columnVisibility,
    },
  })

  const downloadExcel = (data) => {
    const worksheet = XLSX.utils.json_to_sheet(data)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1")
    XLSX.writeFile(workbook, "DataSheet.xlsx")
  }

  const downloadFile = ({ data, fileName, fileType }) => {
    // Create a blob with the data we want to download as a file
    const blob = new Blob([data], { type: fileType })
    // Create an anchor element and dispatch a click event on it
    // to trigger a download
    const a = document.createElement('a')
    a.download = fileName
    a.href = window.URL.createObjectURL(blob)
    const clickEvt = new MouseEvent('click', {
      view: window,
      bubbles: true,
      cancelable: true,
    })
    a.dispatchEvent(clickEvt)
    a.remove()
  }

  const exportToJson = e => {
    e.preventDefault()
    downloadFile({
      data: JSON.stringify(prediction),
      fileName: 'prediction.json',
      fileType: 'text/json',
    })
  }

  const averagePredicted = prediction.reduce((sum, item) => sum + item.prediction, 0) / prediction.length
  console.log('average predicted', averagePredicted)

  if (isLoading) {
    return (
      <div>
        <Loading text="Loading prediction data..." />
      </div>
    )
  }
  
  return (
    <div>
      <NavigationBar />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className='flex flex-col gap-3 mx-auto justify-center items-center xl:w-5/10 lg:w-7/10 w-8/10 my-10'>
          <div className='flex flex-row justify-between items-center rounded-lg p-2 w-full'>
            <p className='font-bold'>{props.hotel.name} / {props.room.name}</p>
            <DialogPredictAgain 
              handlePrediction={props.handlePrediction}
              hotels={props.hotels}
              rooms={props.rooms}
              selectedHotel={props.selectedHotel}
              selectedRoom={props.selectedRoom}
              setSelectedHotel={props.setSelectedHotel}
              setSelectedRoom={props.setSelectedRoom}
              setHasPredictionChanged={props.setHasPredictionChanged}


              // handlePrediction={handlePrediction}
              // rooms={rooms}
              // selectedRoom={selectedRoom}
              // setSelectedHotel={setSelectedHotel}
              // setSelectedRoom={setSelectedRoom}
              // setHasPredictionChanged={setHasPredictionChanged}
            />
          </div>
          <ChartLineInteractive chartData={prediction}/>
        </div>
    
        <HR className='bg-outline-variant mx-20 my-10' />
        {/* Table Section */}
        <div className="flex flex-col md:flex-row gap-20 justify-center mb-10 ">
          <div className="space-y-4 w-fit">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold tracking-tight mx-2">Prediction Data</h2>
              {/* This is just the dropdown menu */}
              <DataTableViewOptions table={table} onClickExcel={() => downloadExcel(prediction)} onClickJson={exportToJson} />
            </div>

            {/* THIS IS THE MISSING TABLE CODE */}
            <div className="rounded-md border w-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-secondary-container border-b text-left">
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <th key={header.id} className="px-4 py-3 font-medium text-on-secondary-container">
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody>
                  {table.getRowModel().rows?.length ? (
                    table.getRowModel().rows.map((row) => (
                      <tr
                        key={row.id}
                        className="border-b transition-colors hover:bg-gray-50"
                      >
                        {row.getVisibleCells().map((cell) => (
                          <td key={cell.id} className="px-4 py-3 bg-surface-container-low">
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </td>
                        ))}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={columns.length} className="h-24 text-center">
                        Loading data...
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <div className='flex flex-col gap-4 h-fit'>
            <HotelCard hotel={props.hotel} average2026={average2026} />
            <PriceTrendCard thisYearPrice={average2026.average_price_idr} nextYearPrice={averagePredicted} />
            {/* <HotelCard /> */}
          </div>
          
          {/* <div className="w-1/4 bg-red-500 my-10 w-0 h-140">sds</div> */}
        </div>
      </motion.div>
    </div>
  )
}

export default PredictionResultsPage