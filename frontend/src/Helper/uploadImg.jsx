function uploadImg (e) {
    function upload (e) {
        const file = e.target.file?.[0];

        if(!file) return;

        const formData = new formData();

        formData.append('textValue', 'Hello world')
        formData.append('image', file)

    }

    return(
        <input type="file"
        className="imgFile"
        onChange={()=>upload(e)} />
    )
}

export default uploadImg;