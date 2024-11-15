import React, {createContext, ReactNode, useContext, useEffect, useRef, useState} from 'react';
import {Chat, ChatEntry, WSJsonMessage} from "../../types";
import {SendJsonMessage} from "react-use-websocket/dist/lib/types";
import useWebSocket from "react-use-websocket";

export interface GutenTagContextProps {
    readonly sendJsonMessage:SendJsonMessage;
    readonly jsonMessage: WSJsonMessage|null;
    readonly connected: boolean;
    readonly heartbeat: boolean;
    readonly chatList: Chat[];
    readonly chatEntry: ChatEntry;
    readonly setChatEntry: (chatEntry: ChatEntry) => void;
}

export interface SocketConnectionProps {
    url: string;
    defaultRetry: number;
    pingInterval: number;
    reconnect: number;
    maxReconnect: number;
}

export interface ChatMessage {
    message:ChatEntry;
}
export interface PingMessage {
    ping: number;
}
export interface StateMessage {
    state: string;
}
export type GTJsonMessage = ChatMessage|PingMessage|StateMessage;

const socketProps:SocketConnectionProps = {
    url: 'wss://gutenprog.com/gt6/chat/',
    defaultRetry: 250,
    pingInterval: 30000,
    reconnect: 1000,
    maxReconnect: 60000,
}

export const initialChatEntry = ():ChatEntry => ({
    userName: window.gt6Params?.user || 'guest',
    tagname: window.gt6Params?.user || '',
    url: '',
    chattext: '',
})

const initialGTContext:GutenTagContextProps = {
    sendJsonMessage: () => {},
    jsonMessage: {
        pong: false,
        list: [],
    },
    connected: false,
    heartbeat: false,
    chatList: [],
    chatEntry: initialChatEntry(),
    setChatEntry: (chat) => {},
}

export const GutenTagContext = createContext<GutenTagContextProps>({...initialGTContext});

export const useGutenTagContext = () => {
    const context = useContext(GutenTagContext);
    if (!context) {
        throw new Error("useGutenTagContext must be used within GutenTagProvider");
    }
    return context;
}

export default function GutenTagProvider({children}: {
    children: ReactNode;
}) {
    const [timerHandler, setTimerHandler] = useState(0);
    const [connected, setConnected] = useState<boolean>(initialGTContext.connected);
    const [heartbeat, setHeartbeat] = useState<boolean>(initialGTContext.heartbeat);
    const [chatList, setChatList] = useState<Chat[]>(initialGTContext.chatList);
    const [chatEntry, setChatEntry] = useState<ChatEntry>({...initialChatEntry()});
    const [jsonMessage, setJsonMessage] = useState<WSJsonMessage|null>(initialGTContext.jsonMessage);
    const pingInterval = useRef<number>(0);
    const pingTimeout = useRef<number>(0);
    const [intervalHandler, setIntervalHandler] = useState(0);
    const [shouldReconnect, setShouldReconnect] = useState(true);
    const {sendJsonMessage, sendMessage, lastJsonMessage, readyState, getWebSocket,} = useWebSocket(socketProps.url, {
        onOpen: openHandler,
        onClose: closeHandler,
        onMessage: messageHandler,
        onError: errorHandler,
        shouldReconnect: () => shouldReconnect,
    });

    useEffect(() => {
        return () => {
            window.clearTimeout(pingTimeout.current);
            window.clearInterval(pingInterval.current);
        }
    }, []);

    useEffect(() => {
        if (!heartbeat) {
            pingTimeout.current = window.setTimeout(() => sendJsonMessage({ping: 1}), 350);
        }
        return () => {
            window.clearTimeout(pingTimeout.current);
        }
    }, [heartbeat]);

    useEffect(() => {
        const jsonMessage = lastJsonMessage as WSJsonMessage|null;
        setJsonMessage(jsonMessage);
        if (jsonMessage?.pong) {
            setHeartbeat(false)
        }
        if (jsonMessage?.list) {
            setChatList(jsonMessage.list);
        }
    }, [lastJsonMessage]);

    const contextValue:GutenTagContextProps = {
        sendJsonMessage,
        jsonMessage,
        connected,
        heartbeat,
        chatList,
        chatEntry,
        setChatEntry,
    }
    return (
        <GutenTagContext.Provider value={contextValue}>
            {children}
        </GutenTagContext.Provider>
    )

    function openHandler(ev: WebSocketEventMap['open']) {
        sendJsonMessage({state: 'connected'});
        sendJsonMessage({sync: 1});
        setConnected(true);
        pingInterval.current = window.setInterval(pingHandler, socketProps.pingInterval);
    }
    function closeHandler(ev: WebSocketEventMap['close']) {
        setConnected(false);
        window.clearInterval(intervalHandler);
    }

    function messageHandler(ev: WebSocketEventMap['message']) {
        // console.log('message', ev);
    }
    function errorHandler(ev: WebSocketEventMap['error']) {
        console.log('error', ev);
    }

    function pingHandler() {
        setHeartbeat(true);
        setTimerHandler(() => window.setTimeout(() => sendJsonMessage({ping: 1}), 350));
    }


}
