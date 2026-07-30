import { useState } from 'react'
import { Chatbot } from 'supersimpledev'
import '../styles/ChatInput.css'

function ChatInput({ chatMessages, setChatMessages }) {
        const [inputText, setInputText] = useState("");

        function saveInputText(e) {
          setInputText(e.target.value);
        }

        function sendMessages() {
          const newChatMessages = [
            ...chatMessages,
            {
              message: inputText,
              sender: "User",
              id: crypto.randomUUID(),
            },
          ];
          setChatMessages(newChatMessages);

          const response = Chatbot.getResponse(inputText);
          setChatMessages([
            ...newChatMessages,
            {
              message: response,
              sender: "Bot",
              id: crypto.randomUUID(),
            },
          ]);

          setInputText("");
        }

        return (
          <div className="chat-input-container">
            <input
              placeholder="Send a message..."
              size="20"
              onChange={saveInputText}
              value={inputText}
              className="chat-input"
            />
            <button onClick={sendMessages} className="send-btn">
              Send
            </button>
          </div>
        );
      }
      export default ChatInput;
