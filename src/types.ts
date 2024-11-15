import {SendJsonMessage} from "react-use-websocket/dist/lib/types";

export interface Chat {
    id: number;
    username: string;
    tagname:string;
    url:string;
    chattext: string;
    flagged: boolean;
    deleted: boolean;
    createdAt: string;
    updatedAt: string;
    deletedAt: string;
}

export interface EmojiList {
    [key:string]: string,
}

export interface Emoji {
    key:string,
    image: string,
}

export interface GT6Params {
    user?:string;
}

export interface WSJsonMessage {
    pong?: boolean|number;
    list?: Chat[];
}

export interface ChatListContextProps {
    readonly chatList: Chat[];
    readonly setChatList: (value: Chat[]) => void;
    readonly emojis: EmojiList;
    readonly setEmojis: (emojiList: EmojiList) => void;
}

export interface ChatEntry extends Pick<Chat, 'tagname'|'url'|'chattext'> {
    userName: string;
}

export interface ChatEntryContextProps {
    readonly chatEntry: ChatEntry;
    readonly setChatEntry: (formProps: ChatEntry) => void;
}
