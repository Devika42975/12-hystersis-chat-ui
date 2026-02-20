const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const messagesDiv = document.getElementById('messages');

// Sample bot responses
const botResponses = [
  "That's interesting! Tell me more.",
  "I completely understand. How can I help?",
  "Great question! Let me think about that.",
  "I'd love to hear more about that.",
  "That sounds like a good idea!",
  "I appreciate you sharing that with me.",
  "Let me help you with that.",
  "That's a great observation!",
  "I'm here to help. What else would you like to know?",
  "Interesting perspective! I hadn't thought of it that way."
];

function getTime(){
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function addMessage(text, isUser){
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;
  
  const timestamp = document.createElement('div');
  timestamp.className = 'timestamp';
  timestamp.textContent = getTime();
  
  contentDiv.appendChild(bubble);
  contentDiv.appendChild(timestamp);
  messageDiv.appendChild(contentDiv);
  
  messagesDiv.appendChild(messageDiv);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function sendMessage(){
  const text = messageInput.value.trim();
  if(!text) return;
  
  // Add user message
  addMessage(text, true);
  messageInput.value = '';
  
  // Simulate bot typing and response
  setTimeout(() => {
    const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
    addMessage(randomResponse, false);
  }, 500 + Math.random() * 1000);
}

sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
  if(e.key === 'Enter' && !e.shiftKey){
    e.preventDefault();
    sendMessage();
  }
});
