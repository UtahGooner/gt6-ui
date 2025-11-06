import isEmail from "validator/lib/isEmail";
import isURL from "validator/lib/isURL";

export const isValidURL = (url = '') => {
    return url === '' || isEmail(url) || isURL(url);
};
