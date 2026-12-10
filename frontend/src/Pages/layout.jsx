import '../component/style/layout.css'
import Userstate from "../component/Userstate";
import Content from "../component/Content";
import Chatroom from "../component/chatRoom";
import { useAuthContext } from "../Hooks/useAuthContext";
import useFetch from "../Hooks/useFetch";
import Transpoter from "../component/Transporter";
import GenChatBackground from "./Gen_Chat_Back";

export default function Layout() {
    const url = 'http://localhost:3000/api/chat';
    const { user } = useAuthContext();
    const genChat = useFetch(url);
    
  return (
    <div className='layout-container' >
        <GenChatBackground />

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
          
          />

          <Transpoter
          requestor={genChat.requestor}
          loading={genChat.loading}
          uploadImg={genChat.uploadImg}
          image={genChat.image}
          previewRemover={genChat.previewRemover}
          reselectHandler={genChat.reselectHandler}
          setReselectId={genChat.setReselectId}
           />

      </main>

    </div>
  )
}
