import { useState } from 'react'
import './App.css'
import Login from './pages/Login'
import Dashboard from './pages/dashboard'
import Index from './pages/index'


function App() {
  const [isLoggedIn,setIsLoggedIn] = useState(false);
  const [user,setUser]=useState({
    wallet:{
      transactions:[{}]
    }
  });
  

  return (
    isLoggedIn ? <Dashboard user={user} setUser={setUser}/> : <Login setIsLoggedIn={setIsLoggedIn} setUser={setUser}/>
  )
}

export default App
