import ReactMarkDown from 'react-markdown';

export default function UserMessages({ message }) {

  return (
        <div className="chat-room">
            <div className='user' >
                {message.image && (
                    <img 
                    src={message.image}
                    alt='uploaded media'
                    className='user-uploaded'
                     />
                )}
                    {message.content && (
                    <ReactMarkDown>
                        {message.content}
                    </ReactMarkDown>
                    )}
                <span className='user-time'>
                  {message.time ? message.time : 
                    new Date(message.updatedAt).toLocaleTimeString() }
                </span>
            </div>
        </div>
  )
}
