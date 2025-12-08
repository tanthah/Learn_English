// frontend/src/pages/DashboardPage.jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import {
  FaComments,
  FaMicrophone,
  FaChartLine,
  FaBook,
  FaClock,
  FaTrophy,
} from "react-icons/fa";
import { getUserStats } from "../redux/slices/userSlice";
import ChatHistoryList from "../components/history/ChatHistoryList";

const DashboardPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { stats, loading } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(getUserStats());
  }, [dispatch]);

  const quickActions = [
    {
      title: "Start Chat",
      icon: <FaComments size={30} />,
      color: "primary",
      path: "/chat",
      description: "Practice conversation with AI",
    },
    {
      title: "Voice Practice",
      icon: <FaMicrophone size={30} />,
      color: "success",
      path: "/voice",
      description: "Improve pronunciation",
    },
    {
      title: "View History",
      icon: <FaChartLine size={30} />,
      color: "info",
      path: "/history",
      description: "Review past sessions",
    },
    {
      title: "Learn Vocabulary",
      icon: <FaBook size={30} />,
      color: "warning",
      path: "/vocabulary",
      description: "Expand your word bank",
    },
  ];

  return (
    <Container fluid className="dashboard-page py-4">
      {/* Welcome Section */}
      <Row className="mb-4">
        <Col>
          <Card className="bg-gradient-primary text-white">
            <Card.Body className="p-4">
              <h2>Welcome back, {user?.name}! 👋</h2>
              <p className="mb-0">
                Ready to continue your English learning journey?
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Stats Section */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="stat-card">
            <Card.Body className="text-center">
              <FaComments size={40} className="text-primary mb-2" />
              <h3>{stats?.totalChats || 0}</h3>
              <p className="text-muted mb-0">Chat Sessions</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="stat-card">
            <Card.Body className="text-center">
              <FaMicrophone size={40} className="text-success mb-2" />
              <h3>{stats?.totalVoiceSessions || 0}</h3>
              <p className="text-muted mb-0">Voice Sessions</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="stat-card">
            <Card.Body className="text-center">
              <FaBook size={40} className="text-warning mb-2" />
              <h3>{stats?.vocabLearned || 0}</h3>
              <p className="text-muted mb-0">Words Learned</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="stat-card">
            <Card.Body className="text-center">
              <FaClock size={40} className="text-info mb-2" />
              <h3>{stats?.studyTime || 0}m</h3>
              <p className="text-muted mb-0">Study Time</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Quick Actions */}
      <Row className="mb-4">
        <Col>
          <h4 className="mb-3">Quick Actions</h4>
        </Col>
      </Row>
      <Row className="mb-4">
        {quickActions.map((action, index) => (
          <Col md={6} lg={3} key={index} className="mb-3">
            <Card
              className="quick-action-card h-100"
              onClick={() => navigate(action.path)}
              style={{ cursor: "pointer" }}
            >
              <Card.Body className="text-center">
                <div className={`text-${action.color} mb-3`}>{action.icon}</div>
                <h5>{action.title}</h5>
                <p className="text-muted small mb-0">{action.description}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Recent Activity */}
      <Row>
        <Col lg={8}>
          <h4 className="mb-3">Recent Conversations</h4>
          <ChatHistoryList />
        </Col>
        <Col lg={4}>
          <h4 className="mb-3">Progress</h4>
          <Card className="mb-3">
            <Card.Body>
              <div className="d-flex align-items-center mb-3">
                <FaTrophy size={30} className="text-warning me-3" />
                <div>
                  <h6 className="mb-0">Level Progress</h6>
                  <small className="text-muted">Beginner</small>
                </div>
              </div>
              <div className="progress mb-2" style={{ height: "10px" }}>
                <div
                  className="progress-bar bg-warning"
                  role="progressbar"
                  style={{ width: "45%" }}
                ></div>
              </div>
              <small className="text-muted">45% to Intermediate</small>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header>
              <h6 className="mb-0">Today's Goal</h6>
            </Card.Header>
            <Card.Body>
              <p className="mb-2">
                <FaComments className="me-2" />
                Have 3 conversations
                <span className="float-end text-success">2/3</span>
              </p>
              <p className="mb-2">
                <FaBook className="me-2" />
                Learn 10 new words
                <span className="float-end text-warning">7/10</span>
              </p>
              <p className="mb-0">
                <FaClock className="me-2" />
                Study for 30 minutes
                <span className="float-end text-info">22/30</span>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardPage;