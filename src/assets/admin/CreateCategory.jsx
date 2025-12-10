import React, { useEffect, useState } from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import AdminMenu from '../AdminMenu'
import CategoryForm from '../CategoryForm'
import { useAuth } from '../context/auth'
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';


function CreateCategory() {
  const [categories,setCategories] = useState([])
  const [name,setName] = useState("")
  const [updatedName, setUpdatedName] = useState("")
  const [selected, setSelected]=useState("")
  const [show, setShow] = useState(false);
  
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [auth] = useAuth()

  function getCategories(){
    fetch("https://ecommerceback-rcsk.onrender.com/category/all-category").then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2);
        setCategories(res2.categories)
        
      })
    })
  }

  function handleSubmit(e){
    e.preventDefault()
    let data = {name}
    fetch("https://ecommerceback-rcsk.onrender.com/category/create-category",{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        "authorization":auth.token
      },
      body:JSON.stringify(data)
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2);
        getCategories()
        
      })
    })
  }

  function handleDelete(id){
      fetch(`https://ecommerceback-rcsk.onrender.com/category/delete-category/${id}`,{
        method:"Delete",
        headers:{
          "content-type":"application/json",
          "authorization":auth.token
        }
      }).then((res1)=>{
        res1.json().then((res2)=>{
          console.log(res2);
          getCategories()
          
        })
      })
  }

  function handleUpdate(e){
      e.preventDefault()
    let data = {name:updatedName}
    fetch(`https://ecommerceback-rcsk.onrender.com/category/update-category/${selected._id}`,{
      method:"PUT",
      headers:{
        "Content-Type":"application/json",
        "authorization":auth.token
      },
      body:JSON.stringify(data)
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2);
        setSelected(null)
        setUpdatedName("")
        setShow(false)
        getCategories()
        
      })
    })
  }

  useEffect(()=>{
    getCategories()
  },[])

  return (
    <div className='d'>
      <Container>
        <Row>
          <Col md={3}>
          <AdminMenu/>
          </Col>
          <Col md={9}>
          <CategoryForm value={name} handleSubmit={handleSubmit} setValue={setName}/>
          <h3 className='my-4 text-center'>All Categories</h3>
          <table className='table w-50 mx-auto d-block'>
            <thead>
              <tr>
                <th>NAME</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {
                categories.map((c,i)=>{
                  return(
                    <tr key={i}>
                      <td>{c.name}</td>
                      <td>  <Button variant="primary" onClick={()=>{handleShow(); setUpdatedName(c.name);setSelected(c)}}>
       Edit
      </Button>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Update Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <CategoryForm value={updatedName} setValue={setUpdatedName} handleSubmit={handleUpdate}/>
          </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      <Button variant='danger' className='ms-3' onClick={()=>handleDelete(c._id)}>Delete</Button>
      </td>
                    </tr>
                  )
                })
              }
            </tbody>

          </table>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default CreateCategory