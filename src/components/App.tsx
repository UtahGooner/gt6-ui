import React from 'react';

import '../styles/gt6.css';
import AppStatus from "./ChatList/AppStatus";
import ChatList from "./ChatList/ChatList";
import ChatEntry from "./ChatEntry/ChatEntry";
import GutenTagProvider from "./GutenTag/GutenTagContext";

export default function App() {
    return (
        <GutenTagProvider>
            <div className="chat-container">
                <AppStatus/>
                <ChatList/>
            </div>
            <ChatEntry/>
        </GutenTagProvider>
    )
}
