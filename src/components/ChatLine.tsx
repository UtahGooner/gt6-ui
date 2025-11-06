import EmojifiedText from './EmojifiedText';
import TagName from "./TagName";
import type {Chat} from "../types";
import styled from "@emotion/styled";
import classNames from "classnames";

const ChatLineContainer = styled.div`
    display: flex;
    font-size: 13px;
    padding-right: 3px;
    background-color: white;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: baseline;
    margin-bottom: 0.25rem;
    &.new-chat {
        border-color: var(--bs-blue);
        opacity: 80%;
        color: var(--bs-blue) !important;
    }
    .chat-text {
        flex: 0 0 100%;
        color: #444444;
        border-top: 1px solid var(--dark-border-color);
        margin-top: -1px;
        padding: 0.25rem;
        word-break: break-word;
        max-height: 400px;
        overflow: auto;
    }
`;

const ChatHeader = styled.div`
    display: flex;
    width: 100%;
    flex-direction: row;
    align-items: baseline;
    justify-content: space-between;
`

const ChatName = styled.div`
    color: inherit;
    background-color: var(--light-border-color);
    border-right: 1px solid var(--dark-border-color);
    border-top: 1px solid var(--dark-border-color);
    max-width: 100%;
    font-weight: 500;
    z-index: 2;
    padding: 0 0.25rem;
`
const ChatTimestamp = styled.div`
    font-size: 75%;
    opacity: 80%;
    padding: 0 0.25rem;
    overflow: hidden;
`

const ChatText = styled.div`
    flex: 0 0 100%;
    color: #444444;
    border-top: 1px solid var(--dark-border-color);
    margin-top: -1px;
    padding: 0.25rem;
    word-break: break-word;
    max-height: 400px;
    overflow: auto;
    &.new-chat {
        color: var(--bs-blue);
    }
`
interface ChatLineProps extends Partial<Chat> {
    tagname: string,
    url: string,
    chattext: string,
    isNew?: boolean,
}
const ChatLine = ({createdAt, url, tagname, chattext, isNew}:ChatLineProps) => {
    const timestamp = new Date(createdAt || Date.now()).toLocaleString();
    return (
        <ChatLineContainer className={classNames({'new-chat': isNew})}>
            <ChatHeader>
                <ChatName title={timestamp}>
                    <TagName tagName={tagname} url={url} />
                </ChatName>
                <ChatTimestamp>{timestamp}</ChatTimestamp>
            </ChatHeader>
            <ChatText className={classNames({'new-chat': !!isNew})}>
                <EmojifiedText chatText={chattext}/>
            </ChatText>
        </ChatLineContainer>
    )
};

export default ChatLine;
