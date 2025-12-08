// frontend/src/components/chat/MessageInput.jsx
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Form, Button, InputGroup } from "react-bootstrap";
import { FaPaperPlane, FaMicrophone } from "react-icons/fa";
import { sendMessage, addUserMessage } from "../../redux/slices/chatSlice";
import { toast } from "react-toastify";

const MessageInput = () => {
  const dispatch = useDispatch();
  const { sending, currentSessionId, rolePlay } = useSelector((state) => state.chat);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!message.trim()) {
      toast.warning("Please type a message");
      return;
    }

    // Add user message immediately
    dispatch(addUserMessage(message));
    
    // Clear input
    setMessage("");

    // Send to API
    const result = await dispatch(
      sendMessage({
        message,
        sessionId: currentSessionId,
        rolePlay,
      })
    );

    if (result.type === "chat/sendMessage/rejected") {
      toast.error("Failed to send message");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <InputGroup>
        <Form.Control
          as="textarea"
          rows={2}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message in English... (Press Enter to send, Shift+Enter for new line)"
          disabled={sending}
          className="message-input"
        />
        
        <Button
          variant="outline-secondary"
          disabled={sending}
          title="Voice input (coming soon)"
        >
          <FaMicrophone />
        </Button>
        
        <Button
          type="submit"
          variant="primary"
          disabled={sending || !message.trim()}
        >
          {sending ? "..." : <FaPaperPlane />}
        </Button>
      </InputGroup>
    </Form>
  );
};

export default MessageInput;