
import { useState } from 'react'
import './style/transporter.css'
import { useRef } from 'react';

export default function Transpoter({ 
  requestor,
    loading,
    uploadImg,
    image,
    previewRemover,
    reselectHandler,
    setReselectId
    
}) {
  
const [ value, setValue ] = useState('');


const reselectFileInputRef = useRef(null);
const  fileInputRef = useRef(null);

const reselectImageHandler = (id) => {
   setReselectId(id);
   reselectFileInputRef.current.value = '';
   reselectFileInputRef.current.click();
}

const requestHandler = async (e) => {
  e.preventDefault();
  setValue('')
    fileInputRef.current.value = "";
    await requestor(e);
};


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

              {image.length > 0 && (
                <div className="preview-list" aria-label={`${image.length} images selected`}>
                  {/* hidden input for accessibility */}
                  <input 
                  type="file" 
                  className="hidden-input"
                  ref={reselectFileInputRef}
                  onChange={reselectHandler}
                  accept='image/*'
                  hidden
                   />
                  {image.map((img) => (
                    <div className="img" key={img.id}>
                      <img src={img.url} alt={`Selected upload ${img.id + 1}`} />
                      <div className="img-options">
                        <span 
                        className="reselect-icon" 
                        aria-hidden='true' 
                        aria-label='input-file'
                        onChange={reselectHandler}
                        onClick={()=>reselectImageHandler(img.id)}>&#8635;</span>
                        <span 
                        className='remove-icon' 
                        aria-hidden='true'
                        onClick={()=>previewRemover(img.id)} >&times;</span>
                      </div>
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
