import isEmail from "validator/lib/isEmail";
import isURL from "validator/lib/isURL";
import {IsURLOptions} from "validator";

export const isURLOptions: IsURLOptions = {
    require_tld: true,
    disallow_auth: true,
    // require_protocol: true,
}
export const isValidURL = (url = '') => {
    return url === '' || isEmail(url) || isURL(url, isURLOptions);
};
