import { Link } from "react-router-dom"
import './Header.css'

function NavBar() {
  return (
    <div className="header">

      <Link className="link" to="/">Home</Link>

      <br />

      <Link className="link" to="/login">Login</Link>

      <br />

      <Link className="link" to="/signup">Signup</Link>

      <br />

      <Link className="link" to="/profile">Profile</Link>

      <br />

      <Link className="link" to="/feed">Feed</Link>
      <br/>
       <Link className="link" to="/roadmaps">Roadmap</Link>

      <br />
       <Link className="link" to="/doubts">Doubts</Link>
       <br/>
      <Link className="link" to="/try">Try</Link>
       <br/>
      


      
    </div>
  )
}

export default NavBar