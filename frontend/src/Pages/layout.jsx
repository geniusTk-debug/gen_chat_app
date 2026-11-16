import '../component/style/layout.css'
import Userstate from "../component/Userstate";
import Content from "../component/Content";
import Chatroom from "../component/chatRoom";
import { useAuthContext } from "../Hooks/useAuthContext";
import useFetch from "../Hooks/useFetch";
import Transpoter from "../component/Transporter";

export default function Layout() {
    const url = 'http://localhost:3000/api/chat';
    const { user } = useAuthContext();
    const genChat = useFetch(url);
    console.log(genChat.chatHistory, 'chatHistory in layout.jsx')
    
  return (
    <div className='layout-container' >

        <div className={` side-bar-container ${ genChat.extended ? "isExtend" : "notExtend" }` }>

          <Userstate
          user={user} />

          
          <Content
          newTitle={genChat.newTitle}
          chatId={genChat.chatId}
          setChatId={genChat.setChatId}
          newChatHandler={genChat.newChatHandler}
          moreBtnHandler={genChat.moreBtnHandler}
          moreBtn={genChat.moreBtn}
          chatHistory={genChat.chatHistory }
          fetcherById={genChat.fetcherById}
          setIsRename={genChat.setIsRename}
          isRename={genChat.isRename}
          editId={genChat.editId}
          setEditId={genChat.setEditId}
          docsDel={genChat.docsDel}
          model={genChat.model}
          setModel={genChat.setModel}
          isNew={genChat.isNew}
          setIsNew={genChat.setIsNew}
          setMoreBtn={genChat.setMoreBtn}
          canBtnHandler={genChat.canBtnHandler}
          editor={genChat.editor}
          />
            
        </div> 
        
      <main className="chat-container">
          
          
          <Chatroom
          messages={genChat.messages}
          loading={genChat.loading}
          chatHistory={genChat.chatHistory}
          singleChat={genChat.singleChat}
          view={genChat.view}
          newTitle={genChat.newTitle}
          chatId={genChat.chatId}
          src={genChat.src}
          />

          <Transpoter
          requestor={genChat.requestor}
          loading={genChat.loading}
          uploadImg={genChat.uploadImg}
          preview={genChat.preview}
          clearImage={genChat.clearImage} />

      </main>

    </div>
  )
}
