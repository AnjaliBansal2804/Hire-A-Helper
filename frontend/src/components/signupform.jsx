import React from 'react'
import TextHeading from '../components/textheading';
import InputField from '../components/inputfield';
import Button from '../components/button';
import {Link} from 'react-router-dom' ;



export const SignUpForm = () => {
  return (
    <div className='flex justify-center p-5 flex-col items-center px-10'>
        <form action="" className="w-full max-w-xs space-y-4 mt-8">
        <TextHeading text="Join Our Community"/>
        <InputField type="text" placeholder="First Name"/>
        <InputField type="text" placeholder="Last Name"/>
        <InputField type="number" placeholder= "Phone Number"/>
        <InputField type="email" placeholder= "Email"/>
        <InputField type="password" placeholder= "Password"/>
        <Button children="Sign Up" to="/home"/>

        <p className='text-center'>Already have an account?  <span className='text-blue-600 hover:text-gray-700'><Link to="/signin">Sign In</Link></span>
        </p>
       
        </form>
        
    </div>
  )
}

export default SignUpForm ;