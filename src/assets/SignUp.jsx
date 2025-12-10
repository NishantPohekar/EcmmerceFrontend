import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/esm/Container';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { useNavigate } from 'react-router-dom';


function SignUp() {

  const [name,setName] = useState("")
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [address,setAddress] = useState("")
  const [phone,setPhone] = useState("")
  const [answer,setAnswer] = useState("")
  let navigate = useNavigate()


  function adduser(e){
    e.preventDefault()
    let user = {name, email, password, address, phone, answer}
    fetch("https://ecommerceback-rcsk.onrender.com/auth/register",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(user)
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2);
        if(res2.user){
        alert(`${name} added successfully`)
        navigate("/signin")
      }
      else{
        alert("Please enter correct details")
      }
        
      })
    })
    setName("")
    setEmail("")
    setPassword("")
    setAddress("")
    setPhone("")
    setAnswer("")
    navigate("/signin")
  }

  return (
      <div className='d'>

    <Container className='text-center'>
           <Form className='w-25 text-center mx-auto d-block mt-4 px-3 shadow p-4' onSubmit={adduser}>
            <h3 className='my-4'>Registration Form</h3>
            
      <Form.Group className="mb-3" controlId="formGroupName">
        <Form.Control type="text" placeholder="Enter name" value={name} onChange={(e)=>setName(e.target.value)}/>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Control type="email" placeholder="Enter email" value={email} onChange={(e)=>setEmail(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Control type="password" placeholder="Enter Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formGroupAddress">
        <Form.Control type="text" placeholder="Enter address" value={address} onChange={(e)=>setAddress(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formGroupPhone">
        <Form.Control type="text" placeholder="Enter Phone number" value={phone} onChange={(e)=>setPhone(e.target.value)}/>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formGroupAddress">
        <Form.Control type="text" placeholder="Enter your favourite sports" value={answer} onChange={(e)=>setAnswer(e.target.value)}/>
      </Form.Group>

     <Button variant="primary" type="submit">
        Sign Up
      </Button>


    </Form>
    </Container>
      </div>
  )
}

export default SignUp