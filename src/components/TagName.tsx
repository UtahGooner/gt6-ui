import isEmail from "validator/lib/isEmail";
import isURL from "validator/lib/isURL";
import React from "react";
import parseUrl from "parse-url";


const TagName = ({url = '', tagName = ''}: {
    url: string,
    tagName: string,
}) => {
    url = url.trim();
    if (isEmail(url)) {
        return (<a href={`mailto:${url}`} target="_blank">{tagName}</a>);
    }
    if (isURL(url)) {
        try {
            parseUrl(url);
            return (<a href={url} target="_blank">{tagName}</a>);
        } catch(err:unknown) {}
    }
    return (<span>{tagName}</span>);
};

export default TagName;
