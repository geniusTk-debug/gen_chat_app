import ReactMarkDown from 'react-markdown';

export default function UserMessages({ message,src }) {
    console.log(message, 'message in UserMessages.jsx')
    console.log(message.content, 'message.content in UserMessages.jsx') 
    console.log(src, 'src in UserMessages.jsx')

  return (
        <div className="chat-room">
            <div className='user' >
                        {src && (
                            <img 
                                style={{
                                    maxWidth: '100px',
                                    maxheight: '100px',
                                    borderRadius : '10px'}}
                                src={src} alt="ref" className="user-img" />
                        )}
                    <ReactMarkDown>
                        {message.content}
                    </ReactMarkDown>
                <span className='user-time'>
                  {message.time ? message.time : 
                    new Date(message.updatedAt).toLocaleTimeString() }
                </span>
            </div>
        </div>
  )
}
