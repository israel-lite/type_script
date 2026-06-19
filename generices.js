"use strict";
function holdItem(item) {
    return item;
}
let result1 = holdItem("Fire Zone");
let result2 = holdItem(999);
let result3 = holdItem(true);
// why not use "any" instead of "generics"?,
// and we will have a code like:
let hold = (item) => {
    return item;
};
let result4 = hold("Fire Zone");
let result5 = hold(999);
let result6 = hold(true);
