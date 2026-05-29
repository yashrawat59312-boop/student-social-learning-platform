import "./Login.css";
import { useActionState, useEffect, useState } from "react";

function Login() {


  const handleLogin = (prevData, formData) => {
    const existingUser=localStorage.getItem('user');
    if(existingUser){
      return{error:'user already logged in'}
    }
    let email = formData.get('email');
    let password = formData.get('password');

    let regex = /^[A-Z0-9]+$/i;

    if (!email) {
      return { error: "Email is required" };
    }
    else if (!email.includes("@")) {
      return { error: "Invalid email format" };
    }
    else if (!password) {
      return { error: "Password is required" };
    }
    else if (!regex.test(password)) {
      return { error: "Password must be alphanumeric only" };
    }
    else {
      localStorage.setItem('user', JSON.stringify({ email }));
      return { success: "Login successful" };
    }
  };

  useEffect(() => {
    const user = localStorage.getItem('user');

    if (user) {
      console.log("you are already logged in");
      
    }
  }, []);
  const handleLogout=()=>{
    localStorage.removeItem('user');
    window.location.reload()
  }

  const [data, action, pending] = useActionState(handleLogin, null);

  return (
    <div className="login-container">

      <div className="login-box">

        <h1>Welcome Back</h1>
        <p>Login to continue your learning journey</p>

        <form action={action}>

          <input
            name="email"
            type="email"
            placeholder="Enter your email"
          />

          <input
            name="password"
            type="password"
            placeholder="Enter your password"
          />

          <button type="submit" disabled={pending}>
            {pending ? "logging in..." : "Login"}
          </button>

          {data?.error  && <span style={{ color: "red" }}>{data.error}</span>}
          {data?.success && <span style={{ color: "green" }}>{data.success}</span>}
      {/*  {(<p>you are already logged in</p>)}*/}
        </form>
        <button onClick={handleLogout}>Logout</button>

      </div>
    </div>
  );
}

export default Login;