// frontend/src/components/chat/ChatBox.jsx
import { useEffect, useRef } from "react";
import { Card } from "react-bootstrap";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import RolePlaySelector from "./RolePlaySelector";
import "../../styles/Chat.css";

const ChatBox = () => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, []);

  return (
    <Card className="chat-box h-100">
      <Card.Header className="bg-primary text-white">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">💬 English Chat Practice</h5>
          <RolePlaySelector />
        </div>
      </Card.Header>
      
      <Card.Body className="chat-messages p-0">
        <MessageList />
        <div ref={messagesEndRef} />
      </Card.Body>
      
      <Card.Footer className="bg-light">
        <MessageInput />
      </Card.Footer>
    </Card>
  );
};

export default ChatBox;