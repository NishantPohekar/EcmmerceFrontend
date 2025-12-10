import React from 'react'
import { useSearch } from './context/search'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Card from 'react-bootstrap/Card';
import { FaRupeeSign } from "react-icons/fa";
import Button from 'react-bootstrap/Button';
import { useCart } from './context/cart'

function Search() {
    const [search,setSearch] = useSearch()
    const [cart,setCart] = useCart()

  return (
    <div className='text-center'>
        <h2>Search Result</h2>
        <h4>
            {
                search.result.length<1?"No Products Found":`Total ${search.result.length} products found`
                
            }
        </h4>
        <Container>
            <div className="row row-cols-1 row-cols-md-4 g-4">
            {
              search.result.map((p,i)=>{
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
        </Container>

    </div>
  )
}

export default Search