import ReactMarkDown from 'react-markdown';

export default function UserMessages({ message }) {
console.log(message, 'inside user message');
console.log(message.images, 'inside user message - images');
const imagesUrl = Array.isArray(message.images) ? message.images : [];
  return (
        <div className="chat-room">
            <div className='user' >
                {imagesUrl.length > 0 && (
                  <div className="user-images">
                 {imagesUrl.map((img,i)=> {
                    return (
                       <img 
                        className='user-uploaded'
                        src={img.url ? `http://localhost:3000${img.url}` : img}
                        alt={`user-uploaded${img._id}`}
                        key={i}
                     />
                    )
                 })}
                  </div>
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
