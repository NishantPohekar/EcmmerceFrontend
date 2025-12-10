import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Card from 'react-bootstrap/Card';
import { FaRupeeSign } from "react-icons/fa";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useCart } from './context/cart';

function Home() {
  const [categories,setCategories] = useState([])
  const [products,setProducts]= useState([])
  const [checked,setChecked] = useState([])
  const [cart,setCart] = useCart()

  function getCategories() {
      fetch(`https://ecommerceback-rcsk.onrender.com/category/all-category`).then((res1) => {
        res1.json().then((res2) => {
          console.log(res2);
          setCategories(res2.categories);
        });
      });
    }
  
    useEffect(() => {
      getCategories();
    }, []);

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

      function handlefilter(value,id){
          let all = [...checked]
          if(value){
            all.push(id)
          }
          else{
            all = all.filter(c=>c!==id)
          }
          setChecked(all)
      }

      function filterproduct(){
        let data = {checked}
        fetch("https://ecommerceback-rcsk.onrender.com/product/filter-product",{
          method:"post",
          headers:{
            "Content-type":"application/json"
          },
          body:JSON.stringify(data)
        }).then((res1)=>{
          res1.json().then((res2)=>{
            console.log(res2);
            setProducts(res2.products)
            
          })
        })
      }

      useEffect(()=>{
        if(checked.length)
          filterproduct()
      },[checked])

  return (
    <div className='d'>
       <Container>
        <Row>
          <Col md={3}>
            <h2 className='my-4'>Filter by Category</h2>
            {
              categories.map((c,i)=>{
                return(
                   <Form.Check
            
            label={c.name}
            key={c._id}
            name="group1"
            type="checkbox"
            className='p-3 fs-5'
            onChange={(e)=>handlefilter(e.target.checked, c._id)}
          />
                )
              })
            }
            <Button variant='secondary' className='mt-4 fs-5' onClick={()=>window.location.reload()}>Clear Filters</Button>
          </Col>

          <Col md={9}>
            <h2 className="text-center my-4">All Products</h2>
            <div className="row row-cols-1 row-cols-md-3 g-4">
            {
              products.map((p,i)=>{
                return(
                  
                  <Col key={i}>
                 <Card style={{ width: "18rem" }} className='h-100 text-center fixed-card'>
              <Card.Img variant="top" src={`https://ecommerceback-rcsk.onrender.com/product/product-photo/${p._id}`} className='img-fix' />
              <Card.Body>
                <Card.Title>{p.name}</Card.Title>
                <Card.Text >
                  <h5>{p.description}</h5>
                  <h5><FaRupeeSign/>{p.price}</h5>
                  <Button type='primary'
                  onClick={()=>{setCart([...cart,p])
                    localStorage.setItem("cart",JSON.stringify([...cart,p]))
                  }}>Add to Cart</Button>
                </Card.Text>
                
              </Card.Body>
            </Card>
            </Col>
            )
              })
            }
            </div>
           
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Home