import React from 'react'
import SignUpForm  from '../components/signupform'
import Picture from '../components/picture'

const SignUp = () => {
  return (
  <div className = "flex justify-center items-center bg-white min-h-screen py-4 px-2 ">
        <div className="flex flex-col md:flex-row md:shadow-2xl rounded-4xl bg-purple-300 max-w-4xl w-full overflow-hidden">
            <Picture />
            <SignUpForm />
        </div>
    </div>
  )
}

export default SignUp