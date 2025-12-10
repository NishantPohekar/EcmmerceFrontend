import React from 'react'
import Form from 'react-bootstrap/Form';
import { useState } from 'react'
import Button from 'react-bootstrap/esm/Button';
import Container from 'react-bootstrap/esm/Container';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './context/auth';

function ForgotPassword() {
    const [email,setEmail]=useState("")
    const [answer, setAnswer] = useState("")
    const [password,setPassword] = useState("")
    const [auth, setAuth] = useAuth();

    const navigate = useNavigate()
    function chngpass(e){
         e.preventDefault()
    let user = {email, newPassword:password, answer}
    fetch("https://ecommerceback-rcsk.onrender.com/auth/forgotpass",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(user)
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2);
        alert(`password changed successfully`)
        setAuth({
          ...auth,
          user:res2.user,
          token:res2.token
        })
        localStorage.setItem("auth",JSON.stringify({
          ...auth,
          user:res2.user,
          token:res2.token
        }))
        navigate("/signin")
      })
    })
    setEmail("")
    setPassword("")
    setAnswer("")
    }
  return (
    <div className='d'>
        <Container className='text-center'>
        <Form className='w-25 text-center mx-auto d-block mt-4 px-3 shadow p-4' onSubmit={chngpass}>
            <h3 className='my-4'>Change Password</h3>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Control type="email" placeholder="Enter email address" value={email} onChange={(e)=>setEmail(e.target.value)}/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupAnswer">
        <Form.Control type="password" placeholder="Which is your favorite sports ?"  value={answer} onChange={(e)=>setAnswer(e.target.value)}/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Control type="password" placeholder="Enter Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
      </Form.Group>
      <Button type='submit' variant='primary'>Submit</Button>
    </Form>
    </Container>
    </div>
  )
}

export default ForgotPassword