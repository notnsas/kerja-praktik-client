import DropDown from "./DropDown"
import { useState } from 'react'

const Box = (props) => {

  console.log('props', props)

  console.log('handlePrediction', props.handlePrediction)

  return (
    <div className=" flex flex-row min-h-screen justify-center bg-background">
      <section className="w-full max-w-md">
        <div className="rounded-lg bg-surface-container-low p-15 shadow-lg outline outline-1 outline-outline-variant">
          <div className="mb-8 text-center">
            <div className="mb-4 flex justify-center">
              <svg
                className="h-12 w-12 text-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M3 3v18h18M7 14l3-3 3 3 4-6"
                />
              </svg>
            </div>
            <h1 className="mb-2 text-2xl font-bold text-on-surface">Prediksi Harga Hotel</h1>
            <p className="text-sm text-gray-600">Pilih hotel dan kamar untuk melihat prediksi</p>
          </div>

          <form className="space-y-6">
            <DropDown items={props.hotels} formName="Hotel" selected={props.selectedHotel} setSelected={props.setSelectedHotel} />
            <DropDown items={props.rooms} formName="Room" selected={props.selectedRoom} setSelected={props.setSelectedRoom} />
            {/* <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">Email Address</label>
              <input type="email" id="email" name="email" className="w-full border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-black focus:outline-none" placeholder="your.email@example.com" required />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                <a href="#" className="text-sm text-gray-600 transition-colors hover:text-black">Forgot password?</a>
              </div>
              <input type="password" id="password" name="password" className="w-full border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-black focus:outline-none" placeholder="Enter your password" required />
            </div>

            <div className="flex items-center">
              <input type="checkbox" id="remember" name="remember" className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black" />
              <label htmlFor="remember" className="ml-2 block text-sm text-gray-700"> Remember me </label>
            </div> */}

            <button type="submit" onClick={(e) => props.handlePrediction(e, props.selectedHotel, props.selectedRoom)} className="w-full bg-primary rounded-lg mt-3 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800">Prediksi</button>
          </form>
        </div>
      </section>

    </div>
  )
}  
  

export default Box