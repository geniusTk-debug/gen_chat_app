
import { useState } from 'react'
import './style/transporter.css'
import { useRef } from 'react';

export default function Transpoter({ 
  requestor,
    loading,
    uploadImg,
    preview,
    clearImage
}) {
  
const [ value, setValue ] = useState('');
const  fileInputRef = useRef(null);


const requestHandler = async (e) => {
  e.preventDefault();
  fileInputRef.current.value = "";
  clearImage();
  setValue('')
  await requestor(e);
};
console.log(fileInputRef.current?.value, 'fileInputRef.current.value in transporter.jsx')
  return (
    <>
        <div className="transporter-container">
            
            <form className="form-data">
              <input 
              type="file"
              accept="image/*"
              className={ preview ? 'src' : 'file' }
              ref={fileInputRef}
              onChange={uploadImg}
              />
              {preview && <div className="img"><img src={preview} alt="upload" /></div>}
            </form>

          <form onSubmit={requestHandler} >
          
              <input
                className='main-input'
                autoComplete='off'
                value={value}
                name='client_input'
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
