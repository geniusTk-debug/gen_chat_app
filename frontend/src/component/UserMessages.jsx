import ReactMarkDown from 'react-markdown';
export default function UserMessages({ message }) {

  return (
        <div className="chat-room">
            <div className={`user${message.images.length ? ' has-images' : ''}`}>
                {message.images.length > 0 && (
                  <div className="user-images">
                 {message.images.map((img,i)=> {
                  const rawUrl = Array.isArray(img.url)
                                   ? img.url[0] 
                                   : img.url
                  const imgUrl = rawUrl.startsWith('/upload')
                                 ? import.meta.env.VITE_GEN_CHAT_BASE+rawUrl
                                 : rawUrl                                     

                    return (
                       <img 
                        className='user-uploaded'
                        src={imgUrl}
                        alt={`User upload ${i + 1}`}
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
