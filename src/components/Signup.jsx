import { Link } from 'react-router-dom'

const Signup = () => {

  return (
    <div className='bg-white shadow-xl w-94 md:h-[400px] h-[70%] flex justify-center items-center rounded-lg'>
      <form className='flex flex-col w-[90%] h-[90%] justify-center items-center'>

        <div className='mb-8 w-full flex justify-between '>
            <label className='mr-1'>Name:</label>
            <input  type="text" required className='border-b-1 border-green-700 w-[83%] outline-none ' />
        </div>

        <div className='mb-8 w-full '>
            <label className='mr-1'>Email:</label>
            <input type="email" required className='border-b-1 border-green-700 w-[86%] outline-none ' />
        </div>

        <div className='mb-8 w-full '>
            <label className='mr-1'>Password:</label>
            <input type="password" required className='border-b-1 border-green-700 w-[77%] outline-none ' />
        </div>

        <button onClick={register} className='w-full h-9 bg-green-600 mb-3 text-white font-bold rounded-2xl cursor-pointer'>Sign up</button>

        <p className='mb-3'>or</p>

        <button className='w-full h-9 text-green-600 font-bold border-1 rounded-2xl mb-1 cursor-pointer'>Continue with Google</button>

        <p className='text-[13px]'>Already have an account? <Link to="/login" className='text-green-600'>Login</Link></p>
      </form>
    </div>
  )
}

export default Signup
