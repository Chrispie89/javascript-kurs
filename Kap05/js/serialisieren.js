"use strict";

const datum = {
    jetzt: new Date(),
};

console.log(datum, typeof datum); // object
console.log(datum.jetzt, typeof datum.jetzt); // date-object
console.log("Eigenschaft 'jetzt': " + datum.jetzt, typeof datum.jetzt); // date-object formatiert

let datumString = JSON.stringify(datum);//legt einen JSON-String mit den Objekteigenschaften an.
for (let i = 1; i <= 1000000000000; i++) {
    let w = Math.sqrt(i);
}


console.log(datumString, typeof datumString);

let jetztRepro = JSON.parse(datumString);

console.log(jetztRepro, typeof jetztRepro);
console.log(jetztRepro, typeof jetztRepro.jetzt);
console.log("Eigenschaft `jetzt`:", jetztRepro.jetzt, typeof jetztRepro);
