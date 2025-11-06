import {useEffect, useRef, useState} from 'react';
import useWebSocket from "react-use-websocket";
import ChatList from "./ChatList";
import Status from "./Status";
import ChatForm from "./ChatForm";
import type {Chat, SubmitMessageProps, WSJsonMessage} from "../types";

const socketURL = 'wss://gutenprog.com/gt6/chat/';

const SOCKET = {
    DEFAULT_RETRY: 250,
    PING_INTERVAL: 30000,
    RECONNECT: 1000,
    MAX_RECONNECT: 10 * 60 * 1000,
};

export default function GutenTag() {
    const intervalRef = useRef(0);
    const timerRef = useRef(0);
    const [connected, setConnected] = useState(false);
    const [chatList, setChatList] = useState<Chat[]>([]);
    const [heartbeat, setHeartbeat] = useState(false);
    const [tagName, setTagName] = useState(window.gt6Params?.user || '');
    const [url, setUrl] = useState('');
    const [chatText, setChatText] = useState('');

    const onSubmitMessage = (arg:SubmitMessageProps) => {
        sendJsonMessage({message: {...arg, username: window.gt6Params?.user ?? 'guest'}})
        setChatText('');
    }


    useEffect(() => {
        return () => {
            window.clearInterval(intervalRef.current);
            window.clearTimeout(timerRef.current);
        }
    }, []);

    const pingHandler = () => {
        setHeartbeat(true);
        timerRef.current = window.setTimeout(() => sendJsonMessage({ping: 1}), 350);
    }

    const onOpen = (_: WebSocketEventMap['open']) => {
        sendJsonMessage({state: 'connected'});
        sendJsonMessage({sync: 1});
        setConnected(true);
        intervalRef.current = window.setInterval(pingHandler, SOCKET.PING_INTERVAL);
    }
    const onClose = (_: WebSocketEventMap['close']) => {
        setConnected(false);
        window.clearInterval(intervalRef.current);
    }

    const onMessage = (_: WebSocketEventMap['message']) => {
        // console.log('message', ev);
    }

    const onError = (ev: WebSocketEventMap['error']) => {
        console.log('error', ev);
    }

    const {sendJsonMessage, lastJsonMessage} = useWebSocket(socketURL, {
        onOpen,
        onClose,
        onMessage,
        onError,
        shouldReconnect: () => true,
    });

    const jsonMessage = lastJsonMessage as WSJsonMessage;

    useEffect(() => {
        if (!lastJsonMessage) {
            return;
        }
        if (jsonMessage.pong) {
            return setHeartbeat(false);
        }
        if (jsonMessage.list) {
            return setChatList(jsonMessage.list);
        }
    }, [lastJsonMessage]);

    return (
        <div>
            <Status connected={connected} ping={heartbeat}/>
            <ChatList list={chatList} tagName={tagName} url={url} chatText={chatText}/>
            <div>
                <ChatForm chatName={tagName} onChangeChatName={value => setTagName(value)}
                          url={url} onChangeUrl={value => setUrl(value)}
                          chatText={chatText} onChangeChatText={value => setChatText(value)}
                          onSubmit={onSubmitMessage}/>
            </div>
        </div>
    )
}
