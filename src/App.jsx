import { useState } from 'react'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
  }

  return(
    <div className='container'>
      <h1>
        {isLoggedIn ? "Welcome Adarsh" : "Welcome Guest"}
      </h1>

      {isLoggedIn && (
        <p className='success'>
          You are successfully logged in.
        </p>
      )}

      {!isLoggedIn && (
        <p className='info'>
          Please Login to continue.
        </p>
      )}
        
      
      <button
        className={isLoggedIn ? "logout-btn" : "login-btn"} 
        onClick={handleLogin}
      >
          {isLoggedIn ? "Logout" : "Login"}
        </button>
    </div>
  )
}

export default App
