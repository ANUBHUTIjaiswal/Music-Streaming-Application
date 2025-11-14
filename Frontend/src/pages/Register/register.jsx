import React from 'react'
import '../Register/register.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const register = () => {

  const navigate = useNavigate();

  function handleRegister(event){
     event.preventDefault();

    const username = document.querySelector('#username').value;
    const password = document.querySelector('#password').value;

    axios.post("http://localhost:3000/auth/register",{
        username,
        password
    },{withCredentials:true}).then((res)=>{
       console.log(res.data);
        navigate('/');
    })


  }
  return (
    <section className='register'>
        <h1>EchoVerse</h1>
        <div className="middle">
            <h2>Create new account</h2>
            <form onSubmit={handleRegister} action="">
                <input id='username' type="text" placeholder='Username' />
                <input id='password'type="Password" placeholder='Password' />
                <input type="submit" value={"Register"} />
            </form>
        </div>

        <p>Already have an account? <Link to={"/login"}>Login</Link></p>

    </section>
  )
}

export default register
