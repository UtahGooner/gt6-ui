import React, {ChangeEvent, FormEvent, KeyboardEventHandler, useEffect, useRef, useState} from 'react';
import classNames from "classnames";
import TextareaAutosize from "react-textarea-autosize";
import SmileyHintList from "../SmileyHintList";
import {isValidURL} from "./utils";
import ChatEntryName from "./ChatEntryName";
import {emojiArray} from "../../emoji";
import {Emoji} from "../../types";
import {useGutenTagContext} from "../GutenTag/GutenTagContext";

export default function ChatEntry() {
    const {chatEntry, setChatEntry, sendJsonMessage} = useGutenTagContext();
    const [validURL, setValidURL] = useState<boolean>(isValidURL(chatEntry.url));
    const [autoComplete, setAutoComplete] = useState<boolean>(false);
    const [matching, setMatching] = useState<Emoji[]>([]);
    const [start, setStart] = useState(0);

    const formRef = useRef<HTMLFormElement>(null);
    const nameRef = useRef<HTMLInputElement>(null);
    const chatRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        setValidURL(isValidURL(chatEntry.url));
    }, [chatEntry]);

    const submitHandler = (ev?: FormEvent) => {
        ev?.preventDefault();
        sendJsonMessage({message: chatEntry})
        setChatEntry({...chatEntry, chattext: ''});
    }

    const changeHandler = (ev: ChangeEvent<HTMLTextAreaElement>) => {
        setChatEntry({...chatEntry, chattext: ev.target.value});
    }

    const keyUpHandler: KeyboardEventHandler<HTMLTextAreaElement> = (ev) => {
        console.log(ev.key);
        switch (ev.key) {
            case 'Enter':
                ev.preventDefault();
                const isValid = formRef.current?.checkValidity();
                if (!chatEntry.tagname) {
                    nameRef.current?.focus();
                    return;
                }

                if (!isValid || !validURL || !chatEntry.chattext.trim().length) {
                    return;
                }

                submitHandler();
                return;
            case ':':
                if (autoComplete) {
                    setAutoComplete(false);
                    return;
                }
                setStart(() => chatRef.current?.selectionStart || start);
                setMatching(emojiArray);
                setAutoComplete(true);
                return;
        }
        if (autoComplete) {
            const selectionEnd = chatRef.current?.selectionEnd || 0;
            if (selectionEnd < start) {
                setAutoComplete(false);
                return;
            }
            const filter = chatEntry.chattext.substring(start, selectionEnd);
            setMatching(emojiArray.filter(e => e.key.startsWith(filter)))
        }
    }

    const onClickSmileyHint = (key: string) => {
        if (!chatRef.current) {
            return;
        }
        const selectionEnd = chatRef.current?.selectionEnd;
        if (selectionEnd < start) {
            return;
        }
        chatRef.current.focus();
        chatRef.current.setSelectionRange(start, selectionEnd);
        chatRef.current.setRangeText(key + ':', start, selectionEnd, 'end');
        setChatEntry({...chatEntry, chattext: chatRef.current.value});
        setAutoComplete(false);
        setMatching([])
    }

    return (
        <form onSubmit={submitHandler} ref={formRef} className="chat-form">
            <ChatEntryName ref={nameRef} validURL={validURL}/>
            <TextareaAutosize className="form-control form-control-sm mb-1" disabled={!chatEntry.tagname.trim().length}
                              value={chatEntry.chattext} onChange={changeHandler} onKeyUp={keyUpHandler}
                              ref={chatRef} placeholder="Got something to say?" required
                              minRows={3} maxRows={6}
            />
            {autoComplete && (
                <SmileyHintList matching={matching} onClick={onClickSmileyHint}/>
            )}
            <div className="d-grid gap-2">
                <button
                    className={classNames("btn btn-sm btn-outline-secondary btn-", {'visually-hidden': autoComplete})}
                    type="submit">Submit
                </button>
            </div>
        </form>
    )
}
