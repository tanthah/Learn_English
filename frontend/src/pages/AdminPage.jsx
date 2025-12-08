// frontend/src/pages/AdminPage.jsx
import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Table, Button, Badge, Form, InputGroup } from "react-bootstrap";
import { FaUsers, FaComments, FaMicrophone, FaSearch, FaTrash } from "react-icons/fa";
import { getAllUsers, deleteUser } from "../services/userService";
import { toast } from "react-toastify";
import moment from "moment";

const AdminPage = () => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalChats: 0,
    totalVoiceSessions: 0,
  });
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });

  useEffect(() => {
    fetchUsers();
  }, [pagination.page, searchTerm]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await getAllUsers(pagination.page, pagination.limit, searchTerm);
      setUsers(response.data.users);
      setPagination({
        ...pagination,
        total: response.data.pagination.total,
      });

      // Calculate stats
      const totalChats = response.data.users.reduce((sum, user) => sum + user.totalChats, 0);
      const totalVoice = response.data.users.reduce((sum, user) => sum + user.totalVoiceSessions, 0);
      setStats({
        totalUsers: response.data.pagination.total,
        totalChats,
        totalVoiceSessions: totalVoice,
      });
    } catch (error) {
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      await deleteUser(userId);
      toast.success("User deleted successfully");
      fetchUsers();
    } catch (error) {
      toast.error("Failed to delete user");
    }
  };

  return (
    <Container fluid className="admin-page py-4">
      <Row className="mb-4">
        <Col>
          <h2>Admin Dashboard 👨‍💼</h2>
          <p className="text-muted">Manage users and monitor platform activity</p>
        </Col>
      </Row>

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={4}>
          <Card className="stat-card">
            <Card.Body className="text-center">
              <FaUsers size={40} className="text-primary mb-2" />
              <h3>{stats.totalUsers}</h3>
              <p className="text-muted mb-0">Total Users</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="stat-card">
            <Card.Body className="text-center">
              <FaComments size={40} className="text-success mb-2" />
              <h3>{stats.totalChats}</h3>
              <p className="text-muted mb-0">Total Chats</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="stat-card">
            <Card.Body className="text-center">
              <FaMicrophone size={40} className="text-warning mb-2" />
              <h3>{stats.totalVoiceSessions}</h3>
              <p className="text-muted mb-0">Voice Sessions</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Users Table */}
      <Row>
        <Col>
          <Card>
            <Card.Header>
              <Row>
                <Col md={6}>
                  <h5 className="mb-0">Users Management</h5>
                </Col>
                <Col md={6}>
                  <InputGroup>
                    <InputGroup.Text>
                      <FaSearch />
                    </InputGroup.Text>
                    <Form.Control
                      type="text"
                      placeholder="Search users..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </InputGroup>
                </Col>
              </Row>
            </Card.Header>
            <Card.Body>
              {loading ? (
                <div className="text-center p-5">Loading...</div>
              ) : (
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Chats</th>
                      <th>Voice</th>
                      <th>Joined</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length === 0 ? (
                      <tr>
                        <td colSpan="9" className="text-center text-muted">
                          No users found
                        </td>
                      </tr>
                    ) : (
                      users.map((user, index) => (
                        <tr key={user._id}>
                          <td>{(pagination.page - 1) * pagination.limit + index + 1}</td>
                          <td>
                            <strong>{user.name}</strong>
                          </td>
                          <td>{user.email}</td>
                          <td>
                            <Badge bg={user.role === "admin" ? "danger" : "primary"}>
                              {user.role}
                            </Badge>
                          </td>
                          <td>
                            {user.isVerified ? (
                              <Badge bg="success">Verified</Badge>
                            ) : (
                              <Badge bg="warning">Pending</Badge>
                            )}
                          </td>
                          <td>{user.totalChats}</td>
                          <td>{user.totalVoiceSessions}</td>
                          <td>{moment(user.createdAt).format("MMM DD, YYYY")}</td>
                          <td>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleDeleteUser(user._id)}
                              disabled={user.role === "admin"}
                            >
                              <FaTrash />
                            </Button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </Table>
              )}

              {/* Pagination */}
              {pagination.total > pagination.limit && (
                <div className="d-flex justify-content-center mt-3">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    disabled={pagination.page === 1}
                    onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
                  >
                    Previous
                  </Button>
                  <span className="mx-3 align-self-center">
                    Page {pagination.page} of {Math.ceil(pagination.total / pagination.limit)}
                  </span>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    disabled={pagination.page >= Math.ceil(pagination.total / pagination.limit)}
                    onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
                  >
                    Next
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminPage;