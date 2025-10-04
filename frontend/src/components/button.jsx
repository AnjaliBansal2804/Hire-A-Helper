import React from 'react';
import { useNavigate } from 'react-router-dom';

const Button = ({ children, to, type = "button" }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) {
      navigate(to);
    }
  };

  return (

    <button onClick={handleClick}
      type={type}
      className="w-full  bg-indigo-950  hover:bg-indigo-500 text-white rounded-full py-3 font-semibold"
    >{children}</button>
  );
};

export default Button;