import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios"
import { IoIosEyeOff } from "react-icons/io";
import { IoIosEye } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";


function Login(){
    const [showPassword, setShowPassword]=useState(false)
    const navigate = useNavigate()
    const [email, setEmail] = useState()
    const [password, setPassword] = useState()

    const handleSubmit = (e) =>{
            e.preventDefault()
            axios.post('http://localhost:5000/login', {email, password})
            .then(result => {
                console.log(result)
                if(result.data === "success") {
                    navigate('/home')
                }
            })
            .catch(err => console.log(err))
    }

    return(
        <div className='w-full h-screen  bg-[#0D1321] flex justify-center flex-col items-center'>
             <form className="w-[45%] h-[500px] bg-[#F0EBD8] flex justify-center flex-col items-center gap-5 mt-10 pb-5 rounded-3xl" onSubmit={handleSubmit}>
                <h1 className="text-[#0D1321] font-bold text-4xl self-start ml-15">
                Log In
                </h1>
                <div className="flex items-center border-2 rounded-full px-4 py-2 w-full max-w-md">
                    <MdEmail className='text-[#0D1321] text-2xl mr-2'/>
                    <input type="Email" placeholder='Enter Your Email' className='outline-none w-full text-xl text-[#0D1321] bg-transparent' onChange={(e) => setEmail(e.target.value)}/>
                </div>
                <div className="flex items-center border-2 rounded-full px-4 py-2 w-full max-w-md">
                    <RiLockPasswordFill className='text-[#0D1321] text-2xl mr-2' />
                    <input type={showPassword?"text":"password"} placeholder='Enter Your Password' className='outline-none w-full text-xl text-[#0D1321] bg-transparent' onChange={(e) => setPassword(e.target.value)}/>
                    {showPassword && <IoIosEye className='top-[7px] w-[35px] h-[35px] text-[#0D1321] cursor-pointer' onClick={()=>setShowPassword(false)}/>}
                    {!showPassword && <IoIosEyeOff className='top-[7px]  w-[35px] h-[35px] text-[#0D1321] cursor-pointer' onClick={()=>setShowPassword(true)}/>} 
                    </div>
                <button className='bg-[#0D1321] text-white px-4 py-3 w-full max-w-md rounded-full font-bold -mb-1 cursor-pointer'>
                    Log In
                    </button>
                <button className="hover:bg-[#0D1321] hover:text-white px-4 py-3 w-full max-w-md rounded-full font-bold -mt-1 cursor-pointer outline" onClick={() =>navigate("/signup")} >
                    Create An Account! Sign Up
                    </button>
            </form>
        </div>
    )
}

export default Login