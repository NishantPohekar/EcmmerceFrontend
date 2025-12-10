import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Card from 'react-bootstrap/Card';
import AdminMenu from '../AdminMenu'
import { Link } from 'react-router-dom'
import { FaRupeeSign } from "react-icons/fa";

function Products() {
  const [products,setProducts]=useState([])


  function getAllProds(){
    fetch("https://ecommerceback-rcsk.onrender.com/product/all-products").then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2);
        setProducts(res2.products)
        
      })
    })
  }

  useEffect(()=>{
    getAllProds()
  },[])

  return (
    <div>
      <Container>
        <Row>
          <Col md={3}>
            <AdminMenu />
          </Col>

          <Col md={9}>
            <h2 className="text-center my-4">All Products</h2>
            <div class="row row-cols-1 row-cols-md-3 g-4">
            {
              products.map((p,i)=>{
                return(
                  <Link to={`/Dashboard/admin/update-product/${p.slug}`} key={p._id} className='prod_link'>
                  <Col key={i}>
                 <Card style={{ width: "18rem" }} className='h-100 text-center fixed-card'>
              <Card.Img variant="top" src={`https://ecommerceback-rcsk.onrender.com/product/product-photo/${p._id}`} className='img-fix' />
              <Card.Body>
                <Card.Title>{p.name}</Card.Title>
                <Card.Text >
                  <h5>{p.description}</h5>
                  <h5><FaRupeeSign/>{p.price}</h5>
                </Card.Text>
                
              </Card.Body>
            </Card>
            </Col>
            </Link>)
              })
            }
            </div>
           
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Products