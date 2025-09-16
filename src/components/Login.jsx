import { Link } from 'react-router-dom'


const Login = () => {

  return (
    <div>
      <div className='bg-white shadow-xl w-94 md:h-[400px] h-[300px] flex justify-center items-center rounded-lg'>

      <form className='flex flex-col w-[90%] h-[90%] justify-center items-center'>

        <div className='mb-8 w-full '>
            <label className='mr-1'>Email:</label>
            <input type="email" required className='border-b-1 border-green-700 w-[86%] outline-none ' />
        </div>

        <div className='mb-8 w-full '>
            <label className='mr-1'>Password:</label>
            <input  type="password" required className='border-b-1 border-green-700 w-[77%] outline-none ' />
        </div>

        <button className='w-full h-9 bg-green-600 mb-3 text-white font-bold rounded-2xl cursor-pointer' onClick={login}>Login</button>

        <p className='text-[13px]'>Don't have an account? <Link to="/" className='text-green-600'>Register</Link></p>
      </form>
    </div>
    </div>
  )
}

export default Login
