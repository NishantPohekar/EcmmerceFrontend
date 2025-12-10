import React from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import UserMenu from '../UserMenu'

function Orders() {
  return (
    <div>
        <Container>
             <Row>
                <Col md={3}>
                <UserMenu/>
                </Col>
                <Col md={9}>
                </Col>
             </Row>
          
        </Container>
    </div>
  )
}

export default Orders