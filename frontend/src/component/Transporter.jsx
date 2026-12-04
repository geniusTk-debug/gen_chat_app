
import { useState } from 'react'
import './style/transporter.css'
import { useRef } from 'react';

export default function Transpoter({ 
  requestor,
    loading,
    uploadImg,
    preview,
    
}) {
  
const [ value, setValue ] = useState('');

const  fileInputRef = useRef(null);

const requestHandler = async (e) => {
  e.preventDefault();
  setValue('')
    fileInputRef.current.value = "";
    await requestor(e);
};
console.log(preview, 'preview in transporter')
  return (
    <>
        <div className="transporter-container">
            
            <form className="form-data">
              <label htmlFor="input-file" className="input-file">
                <span className="input-file-icon" aria-hidden="true">＋</span>
                <span>Add images</span>
              </label>
              <input 
              type="file"
              multiple
              accept="image/*"
              id="input-file"
              ref={fileInputRef}
              onChange={uploadImg}
              aria-label="Choose images to upload"
              />

              {preview.length > 0 && (
                <div className="preview-list" aria-label={`${preview.length} images selected`}>
                  {preview.map((img,i) => (
                    <div className="img" key={i}>
                      <img src={img} alt={`Selected upload ${i + 1}`} />
                    </div>
                  ))}
                </div>
              )}

               </form>

          <form className="composer-form" onSubmit={requestHandler} >
          
              <input
                className='main-input'
                type="text"
                autoComplete='off'
                placeholder="Message Gen Chat..."
                aria-label="Write a message"
                value={value}
                name= 'client_input'
                onChange={(e)=>setValue(e.target.value)}
              />
              
              {!loading
              ?
                (
                
                <button className='send-btn' type='submit' >Send</button>
            
                )
              :
                (<div className="spinner-border"role="status"></div>)}
          </form>
        </div>
</>
  )
};
