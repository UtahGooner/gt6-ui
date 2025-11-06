import type {Emoji} from "../types";
import SmileyHint from "./SmileyHint";

interface SmileyHintList {
    matching: Emoji[],
    onClick: (key: string) => void,
}

export default function SmileyHintList({matching, onClick}:SmileyHintList) {
    return (
        <div className="smiley-hint-list">
            {matching.map(emoji => (
                (<SmileyHint key={emoji.key} emoji={emoji} onClick={onClick}/>)
            ))}
        </div>
    );
}

