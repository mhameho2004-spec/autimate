import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import './ChatBot.css';

// Sound effects
const soundEffects = {
  pop: () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.frequency.setValueAtTime(800, audioContext.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.1);
    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    osc.start(audioContext.currentTime);
    osc.stop(audioContext.currentTime + 0.1);
  },
  ping: () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.frequency.setValueAtTime(1200, audioContext.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, audioContext.currentTime + 0.2);
    gain.gain.setValueAtTime(0.2, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0, audioContext.currentTime + 0.2);
    osc.start(audioContext.currentTime);
    osc.stop(audioContext.currentTime + 0.2);
  }
};

function ChatBot() {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('text');
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const synthRef = useRef(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = i18n.language === 'ar' ? 'ar-SA' : 'en-US';

      recognition.onstart = () => {
        setIsRecording(true);
        if (mode === 'voice') {
          setIsListening(true);
        }
      };

      recognition.onend = () => {
        setIsRecording(false);
        setIsListening(false);
      };

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        
        if (mode === 'voice') {
          // In voice mode, auto-send when final result
          setVoiceTranscript(transcript);
          if (event.results[event.results.length - 1].isFinal && transcript.trim()) {
            handleVoiceMessage(transcript);
          }
        } else {
          // In text mode, just update input
          if (transcript.trim()) {
            setInputMessage(transcript);
          }
        }
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [i18n.language]);

  // Initialize Speech Synthesis
  useEffect(() => {
    const synth = window.speechSynthesis;
    synthRef.current = synth;

    return () => {
      if (synth) {
        synth.cancel();
      }
    };
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeText = i18n.language === 'ar'
        ? 'مرحباً! 👋 أنا هنا لمساعدتك. كيف يمكنني خدمتك اليوم؟'
        : 'Hello! 👋 I\'m here to help. How can I assist you today?';

      setMessages([
        {
          type: 'bot',
          text: welcomeText,
          time: new Date().toLocaleTimeString(i18n.language === 'ar' ? 'ar-EG' : 'en-US', {
            hour: '2-digit',
            minute: '2-digit'
          })
        }
      ]);

      // Play welcome ping sound
      setTimeout(() => soundEffects.ping(), 500);
      
      // Speak welcome message
      speakText(welcomeText);
    }
  }, [isOpen, messages.length, i18n.language]);

  const speakText = (text) => {
    if (!synthRef.current) return;

    synthRef.current.cancel();
    soundEffects.pop(); // Play sound effect
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = i18n.language === 'ar' ? 'ar-SA' : 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      soundEffects.ping(); // Play end sound
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    synthRef.current.speak(utterance);
  };

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert(
        i18n.language === 'ar'
          ? 'المتصفح الخاص بك لا يدعم التعرف على الكلام'
          : 'Your browser does not support speech recognition'
      );
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
    } else {
      setVoiceTranscript('');
      recognitionRef.current.start();
    }
  };

  // Handle voice message in voice mode
  const handleVoiceMessage = (transcript) => {
    if (!transcript.trim()) return;

    setLoading(true);
    setVoiceTranscript('');
    soundEffects.pop(); // Play sound when message received

    // Send voice message to backend
    fetch('http://localhost:5000/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: transcript,
        language: i18n.language
      })
    })
      .then(res => res.json())
      .then(data => {
        const replyText = data.reply || (i18n.language === 'ar'
          ? 'لم أستطع فهم سؤالك'
          : 'I couldn\'t understand your question');

        // Store routine suggestions if available
        if (data.isRoutineRequest && data.suggestions) {
          sessionStorage.setItem('routineSuggestions', JSON.stringify(data.suggestions));
        }

        // Speak the response immediately
        speakText(replyText);
      })
      .catch(err => {
        console.error(err);
        const errorMessage = i18n.language === 'ar'
          ? 'حدث خطأ'
          : 'Error';
        speakText(errorMessage);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputMessage.trim() === '') return;

    setLoading(true);
    soundEffects.pop(); // Play sound effect

    const messageText = inputMessage;

    const userMessage = {
      type: 'user',
      text: messageText,
      time: new Date().toLocaleTimeString(i18n.language === 'ar' ? 'ar-EG' : 'en-US', {
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Send message to backend AI
    fetch('http://localhost:5000/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: messageText,
        language: i18n.language
      })
    })
      .then(res => res.json())
      .then(data => {
        const botMessage = {
          type: 'bot',
          text: data.reply || (i18n.language === 'ar'
            ? 'لم أستطع فهم سؤالك، حاول مرة أخرى 😊'
            : 'I couldn\'t understand your question, please try again 😊'),
          time: new Date().toLocaleTimeString(i18n.language === 'ar' ? 'ar-EG' : 'en-US', {
            hour: '2-digit',
            minute: '2-digit'
          })
        };
        setMessages(prev => [...prev, botMessage]);

        // Store routine suggestions if they're included in response
        if (data.isRoutineRequest && data.suggestions) {
          sessionStorage.setItem('routineSuggestions', JSON.stringify(data.suggestions));
        }

        // Speak the bot's response
        speakText(botMessage.text);
      })
      .catch(err => {
        console.error(err);
        const errorMessage = i18n.language === 'ar'
          ? 'حدث خطأ أثناء الاتصال بالخادم 😔'
          : 'An error occurred while connecting to the server 😔';

        const botMessage = {
          type: 'bot',
          text: errorMessage,
          time: new Date().toLocaleTimeString(i18n.language === 'ar' ? 'ar-EG' : 'en-US', {
            hour: '2-digit',
            minute: '2-digit'
          })
        };
        setMessages(prev => [...prev, botMessage]);
        speakText(errorMessage);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    setShowWelcome(false);
  };

  const closeWelcome = () => {
    setShowWelcome(false);
  };

  return (
    <>
      {/* Chatbot Button */}
      <div className={`chatbot-container ${isOpen ? 'open' : ''}`}>
        <button
          className="chatbot-button"
          onClick={toggleChat}
          aria-label="Open chat"
          title={i18n.language === 'ar' ? 'افتح الشات' : 'Open chat'}
        >
          {isOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
          )}
        </button>

        {/* Character Avatar */}
        <div className={`chatbot-character ${isOpen ? 'hidden' : ''}`}>
          <div className={`character-avatar ${isSpeaking ? 'speaking' : ''}`}>
            🤖
          </div>
          <div className="character-wave">👋</div>
        </div>

        {/* Welcome Bubble */}
        {showWelcome && !isOpen && (
          <div className="welcome-bubble">
            <button className="welcome-close" onClick={closeWelcome}>×</button>
            <p>
              {i18n.language === 'ar'
                ? 'مرحباً! كيف يمكنني مساعدتك اليوم؟'
                : 'Hello! How can I help you today?'}
            </p>
          </div>
        )}

        {/* Chat Window */}
        {isOpen && (
          <div className="chatbot-window">
            {/* Chat Header */}
            <div className="chat-header">
              <div className="chat-header-info">
                <div className={`chat-avatar ${isSpeaking ? 'speaking' : ''}`}>🤖</div>
                <div>
                  <h4>
                    {i18n.language === 'ar' ? 'مساعد AutiMate' : 'AutiMate Assistant'}
                  </h4>
                  <span className="chat-status">
                    <span className="status-dot"></span>
                    {i18n.language === 'ar' ? 'متصل الآن' : 'Online'}
                  </span>
                </div>
              </div>
              <button className="chat-close" onClick={toggleChat}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            {/* Mode Toggle */}
            <div className="chat-mode-toggle">
              <button 
                className={`mode-btn ${mode === 'text' ? 'active' : ''}`}
                onClick={() => setMode('text')}
              >
                💬 {i18n.language === 'ar' ? 'نص' : 'Text'}
              </button>
              <button 
                className={`mode-btn ${mode === 'voice' ? 'active' : ''}`}
                onClick={() => setMode('voice')}
              >
                🎤 {i18n.language === 'ar' ? 'صوت' : 'Voice'}
              </button>
            </div>

            {/* Content based on mode */}
            {mode === 'text' ? (
              <>
                {/* Chat Messages - Text Mode */}
                <div className="chat-messages">
                  {messages.map((message, index) => (
                    <div key={index} className={`chat-message ${message.type}`}>
                      {message.type === 'bot' && (
                        <div className="message-avatar">🤖</div>
                      )}
                      <div className="message-content">
                        <p>{message.text}</p>
                        <span className="message-time">{message.time}</span>
                      </div>
                      {message.type === 'user' && (
                        <div className="message-avatar user-avatar">👤</div>
                      )}
                    </div>
                  ))}
                  {loading && (
                    <div className="chat-message bot">
                      <div className="message-avatar">🤖</div>
                      <div className="message-content">
                        <div className="typing-indicator">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                        <p className="loading-text">
                          {i18n.language === 'ar' ? 'جاري المعالجة...' : 'Processing...'}
                        </p>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Voice Control Indicator */}
                {isRecording && (
                  <div className="recording-indicator">
                    <span className="recording-pulse"></span>
                    {i18n.language === 'ar' ? 'جاري الاستماع...' : 'Listening...'}
                  </div>
                )}

                {/* Chat Input - Text Mode */}
                <form className="chat-input-form" onSubmit={handleSendMessage}>
                  <input
                    type="text"
                    className="chat-input"
                    placeholder={i18n.language === 'ar' ? 'اكتب رسالتك...' : 'Type your message...'}
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                  />
                  <button
                    type="button"
                    className={`chat-voice-btn ${isRecording ? 'recording' : ''}`}
                    onClick={toggleRecording}
                    title={i18n.language === 'ar'
                      ? (isRecording ? 'إيقاف التسجيل' : 'بدء التسجيل')
                      : (isRecording ? 'Stop Recording' : 'Start Recording')}
                  >
                    {isRecording ? '🔴' : '🎤'}
                  </button>
                  <button
                    type="submit"
                    className="chat-send-btn"
                    disabled={loading}
                    title={i18n.language === 'ar' ? 'إرسال' : 'Send'}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13"></line>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                  </button>
                  {isSpeaking && (
                    <span className="speaking-indicator" title={i18n.language === 'ar' ? 'جاري التحدث' : 'Speaking'}>
                      🔊
                    </span>
                  )}
                </form>
              </>
            ) : (
              <>
                {/* Voice Mode */}
                <div className="voice-mode-container">
                  {/* Status */}
                  <div className="voice-status">
                    {isRecording && <span className="status-dot listening"></span>}
                    {isSpeaking && <span className="status-dot speaking"></span>}
                    <span className="status-text">
                      {isListening || isRecording ? (i18n.language === 'ar' ? 'جاري الاستماع...' : 'Listening...') : 
                       isSpeaking ? (i18n.language === 'ar' ? 'جاري الرد...' : 'Speaking...') : 
                       (i18n.language === 'ar' ? 'اضغط للتحدث' : 'Tap to speak')}
                    </span>
                  </div>

                  {/* Transcript */}
                  {voiceTranscript && (
                    <div className="transcript-box">
                      <p>{voiceTranscript}</p>
                    </div>
                  )}

                  {/* Large Microphone Button */}
                  <div className="voice-button-container">
                    <button 
                      className={`voice-button ${isRecording ? 'recording' : ''} ${isSpeaking ? 'speaking' : ''} ${loading ? 'loading' : ''}`}
                      onClick={toggleRecording}
                      disabled={isSpeaking || loading}
                    >
                      <span className="mic-icon">🎤</span>
                      <span className="pulse-ring"></span>
                    </button>
                  </div>

                  {/* Instructions */}
                  <p className="voice-hint">
                    {i18n.language === 'ar' 
                      ? 'اضغط واتحدث عن احتياجاتك'
                      : 'Press and speak your needs'}
                  </p>

                  {/* Loading indicator */}
                  {loading && (
                    <div className="voice-loading">
                      <div className="loading-spinner"></div>
                      <p>{i18n.language === 'ar' ? 'جاري المعالجة...' : 'Processing...'}</p>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default ChatBot;
