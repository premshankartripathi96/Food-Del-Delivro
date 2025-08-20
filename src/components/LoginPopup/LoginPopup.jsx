import { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'

const LoginPopup = ({setShowLogin}) => {
const [currState , setCurrsstate] = useState("Log in")

  return (
    <div className='login-popup'>
      <form action="" className="login-popup-container">
        <div className="login-popup-title">
            <h2>{currState}</h2>
            <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt='' />
        </div>
        <div className="login-popup-inputs">
            {currState === "Log in"?<></>: <input type='text' placeholder='Your name' required />}

             <input type='email' placeholder='Your email' required />
              <input type='password' placeholder='Password' required />
        </div>
        <button>{currState === "Sign Up"?"Create account" : "Log in"}</button>
        <div className="login-popup-condition">
            <input type = "checkbox" required/>
            <p>By continuing , I Agree to the Terms of use & privacy policy</p>
        </div>
        {currState === "Log in"
        ?<p>Create a new account ? <span onClick={()=> setCurrsstate("Sign Up")} >Click here</span></p>
        : <p>Already have an account ? <span onClick={()=> setCurrsstate("Log in")} >Login here</span></p>   
    }
        
       
      </form>
    </div>
  )
}

export default LoginPopup
