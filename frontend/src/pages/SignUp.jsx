import React from 'react'
import { useState } from 'react';
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

function SignUp() {
    const primaryColor = '#ff4d2d'; 
    const hovercolor = '#e64323'; 
    const bgcolor = '#fff9f6'; 
    const brodercolor = '#ddd';

    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className='min-h-screen w-full flex items-center justify-center p-4' style={{ backgroundColor: bgcolor }}>
            <div className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8 `} style={{
                border:`1px solid ${brodercolor}`
            }}>
                <h1 className={`text-3xl font-bold mb-2`} style={{color:primaryColor}}>Vingo</h1>
                <p className='text-gray-600 mb-8'>Create your account to get started with delicious food delivery!</p>

                {/* fullName */}

                <div className='mb-4'>
                    <label htmlFor="fullName" className='block text-gray-700 font-medium mb-1'>Full Name</label>
                    <input type="text" className='w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none ' placeholder='Enter  your full name' style={{border:`1px solid ${brodercolor}`}}/>
                </div>

                {/* email */}

                <div className='mb-4'>
                    <label htmlFor="email" className='block text-gray-700 font-medium mb-1'>Email</label>
                    <input type="email" className='w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none ' placeholder='Enter your email' style={{border:`1px solid ${brodercolor}`}}/>
                </div>
                {/* Mobile Number */}

                <div className='mb-4'>
                    <label htmlFor="mobile" className='block text-gray-700 font-medium mb-1'>Mobile Number</label>
                    <input type="text" className='w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none ' placeholder='Enter your mobile number' style={{border:`1px solid ${brodercolor}`}}/>
                </div>
                {/* Password */}

                <div className='mb-4'>
                    <label htmlFor="password" className='block text-gray-700 font-medium mb-1'>Password</label>
                    <div className='relative'>
                        <input type={`${showPassword ? 'text' : 'password'}`} className='w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none ' placeholder='Enter your password' style={{border:`1px solid ${brodercolor}`}}/>
                    
                        <button className='absolute right-3 cursor-pointer top-[15px] text-gray-500' onClick={()=> setShowPassword(prev=>!prev)}>{showPassword?<FaRegEye />:<FaRegEyeSlash />}</button>
                    </div>
                </div>
            </div>
            
                
            

        </div>
    )
}

export default SignUp
