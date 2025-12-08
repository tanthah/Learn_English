// frontend/src/pages/VoicePracticePage.jsx
import { useState, useRef } from "react";
import { Container, Row, Col, Card, Button, Alert } from "react-bootstrap";
import { FaMicrophone, FaStop, FaPlay, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
import RecordRTC from "recordrtc";

const VoicePracticePage = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioURL, setAudioURL] = useState(null);
  const [audioBlob, setAudioBlob] = useState(null);
  const [transcript, setTranscript] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const timerRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const recorder = new RecordRTC(stream, {
        type: "audio",
        mimeType: "audio/webm",
        recorderType: RecordRTC.StereoAudioRecorder,
        numberOfAudioChannels: 1,
        desiredSampRate: 16000,
      });

      recorder.startRecording();
      recorderRef.current = recorder;
      setIsRecording(true);
      setRecordingTime(0);

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);

      toast.success("Recording started");
    } catch (error) {
      console.error("Error starting recording:", error);
      toast.error("Failed to access microphone");
    }
  };

  const stopRecording = () => {
    if (recorderRef.current) {
      recorderRef.current.stopRecording(() => {
        const blob = recorderRef.current.getBlob();
        setAudioBlob(blob);
        setAudioURL(URL.createObjectURL(blob));
        
        // Stop stream
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop());
        }

        // Clear timer
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }

        setIsRecording(false);
        toast.info("Recording stopped");
      });
    }
  };

  const handleSubmit = async () => {
    if (!audioBlob) {
      toast.warning("Please record audio first");
      return;
    }

    setLoading(true);
    
    try {
      const formData = new FormData();
      formData.append("audio", audioBlob, "recording.webm");

      // TODO: Call API to process audio
      // const response = await voiceService.practiceVoice(formData);
      
      // Mock response for now
      setTimeout(() => {
        setTranscript("This is a sample transcript of your speech.");
        setFeedback({
          pronunciationScore: 85,
          fluencyScore: 78,
          grammarScore: 90,
          overallRating: 4,
          feedback: "Good job! Your pronunciation is clear. Try to improve your fluency by speaking more naturally.",
        });
        setLoading(false);
        toast.success("Audio processed successfully");
      }, 2000);
    } catch (error) {
      console.error("Error processing audio:", error);
      toast.error("Failed to process audio");
      setLoading(false);
    }
  };

  const clearRecording = () => {
    setAudioURL(null);
    setAudioBlob(null);
    setTranscript("");
    setFeedback(null);
    setRecordingTime(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <Container fluid className="voice-practice-page py-4">
      <Row className="mb-4">
        <Col>
          <h2>Voice Practice 🎤</h2>
          <p className="text-muted">
            Practice your pronunciation and get instant feedback
          </p>
        </Col>
      </Row>

      <Row>
        <Col lg={6}>
          <Card className="mb-4">
            <Card.Body className="text-center p-5">
              <div className="voice-recorder mb-4">
                {isRecording ? (
                  <div className="recording-indicator">
                    <div
                      className="pulse-animation"
                      style={{
                        width: "120px",
                        height: "120px",
                        borderRadius: "50%",
                        background: "red",
                        margin: "0 auto 20px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <FaMicrophone size={60} color="white" />
                    </div>
                    <h3 className="text-danger">{formatTime(recordingTime)}</h3>
                    <p>Recording...</p>
                  </div>
                ) : (
                  <div>
                    <FaMicrophone size={80} className="text-primary mb-3" />
                    <h5>Ready to Record</h5>
                  </div>
                )}
              </div>

              <div className="d-flex gap-2 justify-content-center">
                {!isRecording ? (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={startRecording}
                    disabled={loading}
                  >
                    <FaMicrophone className="me-2" />
                    Start Recording
                  </Button>
                ) : (
                  <Button
                    variant="danger"
                    size="lg"
                    onClick={stopRecording}
                  >
                    <FaStop className="me-2" />
                    Stop Recording
                  </Button>
                )}

                {audioURL && (
                  <>
                    <Button
                      variant="success"
                      size="lg"
                      onClick={handleSubmit}
                      disabled={loading}
                    >
                      {loading ? "Processing..." : "Analyze"}
                    </Button>
                    <Button
                      variant="outline-secondary"
                      size="lg"
                      onClick={clearRecording}
                    >
                      <FaTrash />
                    </Button>
                  </>
                )}
              </div>

              {audioURL && (
                <div className="mt-4">
                  <audio controls src={audioURL} className="w-100" />
                </div>
              )}
            </Card.Body>
          </Card>

          <Alert variant="info">
            <strong>Tips:</strong>
            <ul className="mb-0 mt-2">
              <li>Speak clearly and at a natural pace</li>
              <li>Try to pronounce each word carefully</li>
              <li>Practice with complete sentences</li>
            </ul>
          </Alert>
        </Col>

        <Col lg={6}>
          {transcript && (
            <Card className="mb-3">
              <Card.Header>
                <h6 className="mb-0">📝 Transcript</h6>
              </Card.Header>
              <Card.Body>
                <p className="mb-0">{transcript}</p>
              </Card.Body>
            </Card>
          )}

          {feedback && (
            <>
              <Card className="mb-3">
                <Card.Header>
                  <h6 className="mb-0">📊 Scores</h6>
                </Card.Header>
                <Card.Body>
                  <Row>
                    <Col md={6} className="mb-3">
                      <div className="text-center">
                        <h3 className="text-primary">{feedback.pronunciationScore}%</h3>
                        <p className="text-muted mb-0">Pronunciation</p>
                      </div>
                    </Col>
                    <Col md={6} className="mb-3">
                      <div className="text-center">
                        <h3 className="text-success">{feedback.fluencyScore}%</h3>
                        <p className="text-muted mb-0">Fluency</p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="text-center">
                        <h3 className="text-warning">{feedback.grammarScore}%</h3>
                        <p className="text-muted mb-0">Grammar</p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="text-center">
                        <h3 className="text-info">
                          {"⭐".repeat(feedback.overallRating)}
                        </h3>
                        <p className="text-muted mb-0">Overall</p>
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>

              <Card>
                <Card.Header>
                  <h6 className="mb-0">💬 Feedback</h6>
                </Card.Header>
                <Card.Body>
                  <p>{feedback.feedback}</p>
                </Card.Body>
              </Card>
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default VoicePracticePage;