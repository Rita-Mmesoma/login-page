import { Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import Signup from './components/Signup'
import Slides from './components/Slides'

function App() {

  return (
    <div className='w-full h-[100vh] bg-green-600 flex'>
      <div className='md:bg-white md:w-[50%] w-full h-full flex justify-center items-center'>
        <Routes>
          <Route path='/' element={<Signup />} />
          <Route path='/login' element={<Login />} />
        </Routes>
      </div>

      <div className=" w-[50%] h-full hidden md:flex flex-col justify-evenly items-center">
        <h1 className='mt-[-3rem] text-white text-2xl'>Read! Read!! Read!!!</h1>
        <Slides />
      </div>
    </div>
  )
}

export default App
