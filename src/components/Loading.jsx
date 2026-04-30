import NavigationBar from './NavigationBar'
import { Spinner } from 'flowbite-react';

const Loading = ({ text }) => (
  <div>
    <NavigationBar />
    <div className="flex flex-col items-center justify-center mx-auto w-full max-w-md my-12 gap-4">
      <p className="text-sm text-gray-500 text-center">
        {text}
      </p>
      <div className="flex items-center justify-center">
        <Spinner size="xl" />
      </div>
    </div>
  </div>
)

export default Loading