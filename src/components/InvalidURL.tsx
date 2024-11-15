import React from 'react';
import parseUrl from "parse-url";

export default function InvalidURL({ url }: { url: string }) {
    if (!url?.trim()) {
        return null;
    }
    try {
        parseUrl(url);
        return null;
    } catch(err:unknown) {
        return (
            <div className="invalid-url" title="Invalid URL">{url}</div>
        )
    }
}
