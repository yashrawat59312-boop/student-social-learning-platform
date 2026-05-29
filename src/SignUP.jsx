import { useActionState } from "react";
import "./Signup.css"

function SignUp() {
  const handleSignup=(prevData,formData)=>{
    const name=formData.get('name');
    const email=formData.get('email')
    const password=formData.get('password')
    const confirmpassword=formData.get('confirmpassword')
    let regex=/^[A-Z0-9]+$/i;
    if(!name){
      return{error:'Name is required'}
    }
    else if(!email ||!email.includes('@')){
      return{error:'invalid email format'}
    }
    else if(!password || !regex.test(password)){
      return{ error: 'password must be alphanumeric'}
    }
    else if(password !== confirmpassword){
  return { error: 'Passwords do not match' }
}
    else{localStorage.setItem('user',JSON.stringify({name,email,password,confirmpassword}))
  return{success:'account created sucessfully'}}
  }
  const[data,action,pending]=useActionState(handleSignup,null);

  return (

    <div className="signup-container">

      <div className="signup-box">

        <h1>Create Account</h1>

        <p>
          Join the student learning community
        </p>

        <form action={action}>

          <input name="name"
            type="text"
            placeholder="Enter your full name"
          />

          <input name="email"
            type="email"
            placeholder="Enter your email"
          />

          <input name="password"
            type="password"
            placeholder="Create password"
          />

          <input name="confirmpassword"
            type="password"
            placeholder="Confirm password"
          />

          <button type="submit" >
            Sign Up
          </button>

        </form>
        {data?.error&&<p style={{color:"red"}}>{data?.error}</p>}
        {data?.success&&<p style={{color:'green'}}>{data?.success}</p>}

      </div>

    </div>
  )
}

export default SignUp