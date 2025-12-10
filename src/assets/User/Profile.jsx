import React from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import UserMenu from '../UserMenu'
import Card from "react-bootstrap/Card";
import { useAuth } from '../context/auth'

function Profile() {
    const [auth] = useAuth()
  return (
    <div>
         <Container>
        <Row>
          <Col md={3}>
            <UserMenu />
          </Col>
          <Col md={9}>
            <Card className="m-4 w-50">
              <Card.Body>
                    <h5>User Name : {auth.user.name}</h5>
                    <h5>Email Address : {auth.user.email}</h5>
                    <h5>User Address : {auth.user.address}</h5>
                    <h5>User Phone : {auth.user.phone}</h5>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Profile