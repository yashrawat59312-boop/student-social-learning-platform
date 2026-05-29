import { Routes,Route } from "react-router-dom"
import Home from "./Home"
import Login from "./Login"
import SignUP from "./SignUP"
import Profile from "./Profile"
import Feed from "./Feed"
import Doubts from'./Doubts'
import Roadmaps from './Roadmaps'
import NavBar from "./NavBar"
import Try from'./Try'

function App() {
  
  return (
    <div>
       <NavBar/>
      <Routes>
       
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUP/>} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/feed" element={<Feed/>} />
        <Route path="/doubts" element={<Doubts />} />
        <Route path="/roadmaps" element={<Roadmaps/>} />
        <Route path="/try" element={<Try/>} />
      </Routes>
      
    
      

    </div>
    
    
  )

}

export default App

