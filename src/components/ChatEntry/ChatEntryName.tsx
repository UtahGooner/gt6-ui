import React, {ChangeEvent} from 'react';
import classNames from "classnames";
import {ChatEntry} from "../../types";
import {useGutenTagContext} from "../GutenTag/GutenTagContext";

export interface ChatEntryNameProps {
    validURL?: boolean;
}

export default React.forwardRef<HTMLInputElement, ChatEntryNameProps>(
    function ChatEntryName({
                               validURL
                           }, ref) {
        const {chatEntry, setChatEntry} = useGutenTagContext()

        const changeHandler = (field: keyof ChatEntry) => (ev: ChangeEvent<HTMLInputElement>) => {
            setChatEntry({...chatEntry, [field]: ev.target.value});
        }

        return (
            <div className="input-group mb-1">
                <span className="input-group-text">
                    <span className="bi bi-person"/>
                </span>
                <input type="text" className="form-control form-control-sm"
                       placeholder="Name" required ref={ref}
                       value={chatEntry.tagname} onChange={changeHandler('tagname')}/>
                <span className="input-group-text">
                    <span className="bi bi-link"/>
                </span>
                <input type="text"
                       className={classNames("form-control form-control-sm", {'bg-warning': !validURL})}
                       placeholder="URL or Email (optional)"
                       value={chatEntry.url} onChange={changeHandler('url')}/>
            </div>
        )
    });
