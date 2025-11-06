import classNames from "classnames";
import styled from "@emotion/styled";

const StatusContainer = styled.div`
    background-color: transparent;
    color: #888888;
    font-size: 10px;
    text-align: right;
    padding: 0 5px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;

    &.disconnected {
        background-color: #666666;
        color: #FFFF00;
        .heartbeat {
            color: black;
        }
    }
    .heartbeat {
        color: #FF000040;
        transition: color ease-in-out 350ms;
        &.ping {
            color: #FF0000;
        }
    }
`;


export interface StatusProps {
    connected: boolean,
    ping: boolean,
}
export default function Status({connected, ping}:StatusProps) {
    const version = import.meta.env.VITE_GT_VERSION;
    const name = import.meta.env.VITE_GT_APP;
    return (
        <StatusContainer className={classNames({disconnected: !connected})}>
            <div className="version">{name}, v. {version}</div>
            <div className={classNames({ping, heartbeat: true})}>
                &#9829;
            </div>
        </StatusContainer>
    )
}
