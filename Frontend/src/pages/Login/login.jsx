import React from 'react'
import '../Login/login.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const login = () => {

  const navigate = useNavigate();

  function handleLogin(event){
      event.preventDefault();
      
      const username = document.querySelector('#username').value;
      const password = document.querySelector('#password').value;

      axios.post("http://localhost:3000/auth/login",{
          username,
          password
      },{withCredentials:true}).then((res)=>{
          console.log(res.data);
          navigate('/');
      })
  }

  return (
    <section className='login'>
        <h1>SoundStream</h1>
        <div className="middle">
            <h2>Welcome back</h2>
            <form onSubmit={handleLogin} action="">
                <input id='username' type="text" placeholder='username' />
                <input id='password' type="Password" placeholder='Password' />
                <input type="submit" value={"Login"} />
            </form>
        </div>

        <p>Don't have an account? <Link to={"/register"}>Sign up</Link></p>

    </section>
  )
}

export default login
