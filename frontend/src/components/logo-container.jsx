import {Link} from "react-router-dom"

export const LogoContainer = () => {
  return (
    <div className="size-50 absolute ">
        <Link to={"/"}>
           <img src="/images/logo.png" alt="" className="object-cover"/>
        </Link>
    </div>
  )
}
