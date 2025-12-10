import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import Col from 'react-bootstrap/esm/Col'
import Row from 'react-bootstrap/esm/Row'
import AdminMenu from '../AdminMenu'
import Container from 'react-bootstrap/esm/Container'

function Users() {
    const [allusers,setAllusers] = useState([])
    function getallusers(){
        fetch(`https://ecommerceback-rcsk.onrender.com/auth/all-users`).then((res1)=>{
            res1.json().then((res2)=>{
                console.log(res2);
                setAllusers(res2.users)
                
            })
        })
    }

    useEffect(()=>{
            getallusers()
    },[])
  return (
    <div className='d'>
        <Container>
        <Row>
            <Col md={3}>
            <AdminMenu/>
            </Col>
            <Col md={9}>
            <h4 className='text-center my-4'>All Users</h4>
                <table className='table m-3'>
                    <thead>
                        <tr>
                        <th>NAME</th>
                        <th>EMAIL ADDRESS</th>
                        <th>ADDRESS</th>
                        <th>PHONE NO.</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            allusers.map((d,i)=>{
                                return (
                                    <tr key={i}>
                                        <td>{d.name}</td>
                                        <td>{d.email}</td>
                                        <td>{d.address}</td>
                                        <td>{d.phone}</td>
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

export default Users