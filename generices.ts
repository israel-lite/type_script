function holdItem<T>(item: T): T {
  return item;
}

let result1 = holdItem<string>("Fire Zone"); 

let result2 = holdItem<number>(999); 

let result3 = holdItem<boolean>(true);
// why not use "any" instead of "generics"?,
// and we will have a code like:
let hold: any = (item: any): any => {
  return item;
}

let result4 = hold("Fire Zone"); 
let result5 = hold(999); 
let result6 = hold(true);

function seePics<P>(item: P): P {
  return item;
}