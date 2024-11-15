import React, {useEffect, useState} from 'react';
import ChatLine from "../ChatLine";
import {useGutenTagContext} from "../GutenTag/GutenTagContext";

export default function ChatList() {
    const {chatList, chatEntry} = useGutenTagContext();
    const [isNewChat, setIsNewChat] = useState<boolean>(!!chatEntry.tagname && !!chatEntry.chattext.trim());
    useEffect(() => {
        setIsNewChat(!!chatEntry.tagname && !!chatEntry.chattext.trim());
    }, [chatEntry]);
    return (
        <>
            {isNewChat && (
                <div className="new-chat">
                    <ChatLine {...chatEntry} />
                </div>
            )}
            {chatList.map(chat => <ChatLine key={chat.id} {...chat}/>)}
        </>
    );
}

