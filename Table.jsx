
import Form from 'react-bootstrap/Form';
// import InputGroup from 'react-bootstrap/InputGroup';
import { useEffect, useState } from "react";
import { Table, Container, Row,Col } from "react-bootstrap";

export default function UsersTable() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then(res => res.json())
      .then(data => setUsers(data.users));
  }, []);

  const [searchTerm, setsearchTerm] = useState('');
  

  return (
    <div>
     <Container>
      <Row>
        <Col >
          <Form.Control type="text" placeholder=" Search by Name" onChange={(e) => setSearchTerm(e.target.value)} value={searchTerm} />
        </Col>
        <Col>
          <Form.Control type="text" placeholder="Sort by age or name" />
        </Col>
        <Col>
          <Form.Control type="text" placeholder="Filter by gender" />
        </Col>
      </Row>
    </Container>
        
      <Container className="py-4">
      <h2 className="mb-3">Users Table</h2>

      <div className="table-responsive">
        <Table striped bordered hover responsive>
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Company</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>
                <td>{user.firstName} {user.lastName}</td>
                <td>{user.age}</td>
                <td>{user.gender}</td>
                <td>{user.company.name}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </Container>
  
    </div>
   );
}
