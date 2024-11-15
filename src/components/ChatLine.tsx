import React from "react";
import EmojifiedText from './EmojifiedText';
import TagName from "./TagName";
import {Chat} from "../types";
import InvalidURL from "./InvalidURL";

type ChatLineProps = Pick<Chat, 'tagname'|'chattext'|'url'> & Pick<Partial<Chat>, 'createdAt'|'updatedAt'|'deletedAt'>;

const ChatLine = ({tagname, chattext, url, createdAt, updatedAt, deletedAt}:ChatLineProps) => {
    const timestamp = new Date(deletedAt ?? updatedAt ?? createdAt ?? Date.now()).toLocaleString();
    return (
        <div className="chat">
            <div className="chat-header">
                <div className="chat-name" title={timestamp}>
                    <TagName tagName={tagname} url={url} />
                </div>
                <div className="chat-timestamp">{timestamp}</div>
            </div>
            <div className="chat-text">
                <InvalidURL url={url} />
                <EmojifiedText chatText={chattext}/>
            </div>
        </div>
    )
};

export default ChatLine;
