import React from 'react'
import { LogoContainer } from './logo-container';
import Button from './button';
import { Children } from 'react';
import TextHeading from './textheading';
import InputField from './inputfield';

function loginform() {
    return (
        <div className='flex justify-center p-8 flex-col items-center'>
            <TextHeading text="Welcome Back"/>
            <form action="" className="w-full max-w-xs space-y-4 mt-8">
            <InputField type="email" placeholder="Email"/>
            <InputField type="password" placeholder="Password"/>
            <div className='text-xs mt-1 text-right text-neutral-800 hover:underline cursor-pointer'>forgot password?</div>
               
                <Button children="Sign In" to='/home' />
                <div className='flex items-center my-2'>
                    <div className="border-b border-gray-400  flex-1" />
                    <span className='mx-3 text-gray-500'>Or</span>
                    <div className="border-b border-gray-400  flex-1" />
                </div>

                <div className="text-center text-sm text-gray-800 mb-2  hover:underline">
                    Don't have an account?
                </div>
                
                <Button children="Sign up" to='/signup' />
            </form>
        </div>

    )
}
export default loginform;