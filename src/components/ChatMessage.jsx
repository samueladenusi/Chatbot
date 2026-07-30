import RobotProfilePicture from '../assets/robot.png'
import UserProfilePicture from '../assets/user.png'
import '../styles/ChatMessage.css'

function ChatMessage({ message, sender }) {
        return (
          <div
            className={
              sender === "User" ? "chat-message-user" : "chat-message-bot"
            }>
            {sender === "Bot" && (
          <img src= {RobotProfilePicture} className="chat-image" />
            )}
            <div className="chat-message">{message}</div>
            {sender === "User" && <img src={UserProfilePicture} className="chat-image" />}
          </div>
        );
      }

      export default ChatMessage;
