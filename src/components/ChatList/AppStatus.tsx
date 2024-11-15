import React from 'react';
import classNames from "classnames";
import packageJSON from "../../../package.json";
import {useGutenTagContext} from "../GutenTag/GutenTagContext";

export default function AppStatus() {
    const {connected, heartbeat} = useGutenTagContext();
    return (
        <div className={classNames("status", {disconnected: !connected})}>
            <div className="version">{packageJSON.name}, v. {packageJSON.version}</div>
            <div className={classNames({ping: heartbeat, heartbeat: true})}>
                &#9829;
            </div>
        </div>
    )
}
