import ChatLine from "./ChatLine";
import type {Chat} from "../types";
import styled from "@emotion/styled";

const ChatContainer = styled.div`
    height: 380px;
    overflow: auto;
    margin-bottom: 3px;
    border: 1px solid var(--dark-border-color);
`

const ChatList = ({list, tagName, url, chatText}:
                      {
                          list: Chat[],
                          tagName?: string,
                          url?: string,
                          chatText?: string,
                      }) => {
    return (
        <ChatContainer className="chat-container">
            {!!chatText && !!tagName && (
                <ChatLine tagname={tagName} url={url || ''} chattext={chatText} isNew={true}/>
            )}
            {list.map(chat => <ChatLine key={chat.id} {...chat}/>)}
        </ChatContainer>
    );


}
export default ChatList;
