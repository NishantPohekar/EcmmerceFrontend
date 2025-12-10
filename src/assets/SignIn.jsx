import React from 'react'
import { useState } from 'react'
import Button from 'react-bootstrap/esm/Button';
import Container from 'react-bootstrap/esm/Container';
import Form from 'react-bootstrap/Form';
import { useAuth } from './context/auth';
import { NavLink, useNavigate } from 'react-router-dom';

function SignIn() {
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [auth,setAuth] = useAuth()
  let navigate = useNavigate()

  function loginuser(e) {
  e.preventDefault();

  fetch("https://ecommerceback-rcsk.onrender.com/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);

      if (data.user) {
        alert(`${email} logged in successfully`);

        // update context
        setAuth({
          user: data.user,
          token: data.token,
        });

        // store new data in localStorage
        localStorage.setItem(
          "auth",
          JSON.stringify({
            user: data.user,
            token: data.token,
          })
        );

        navigate("/");
      } else {
        alert("Please enter correct details");
      }
    })
    .catch((err) => console.log(err));

  setEmail("");
  setPassword("");
}


  return (
    <div className='d'>
      <Container className='text-center m-4 mx-auto'>
         <Form className='w-25 mx-auto d-block p-3 shadow' onSubmit={loginuser}>
          <h2 className='my-3'>Login Form</h2>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Control type="email" placeholder="Enter email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Control type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
      </Form.Group>
      <Button variant='primary' className='my-3' type='submit'>Sign In</Button> <br />
      <NavLink to="/forgotpassword" className={"text-dark text-decoration-none"}>Forgot Password ?</NavLink>
    </Form>
    </Container>
    </div>
  )
}

export default SignIn