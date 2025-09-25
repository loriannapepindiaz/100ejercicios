var lori = 'lorianna';
console.log(lori);
var ide = 'hola';
console.log(ide);
var miranda = 2;
console.log(miranda);
var ale = true;
console.log(ale);
var msg = 'hola mundo';
// Suma dos números
var suma = function (a, b) { return a + b; };
console.log(suma(5, 10));
// Filtra los números pares de un array
var bb = function (cari) { return cari.filter(function (x) { return x % 2 === 0; }); };
console.log(bb([1, 2, 3, 4, 5, 6]));
// Repite una palabra 3 veces
var mibb = function (palabra) { return palabra.repeat(3); };
console.log(mibb("me queme "));
// Verifica si todos los números son mayores a 10
function mayor(lista) {
    return lista.every(function (n) { return n > 10; });
}
console.log(mayor([11, 12, 13]));
// Devuelve el número más grande de un array
var menor = function (nums) { return Math.max.apply(Math, nums); };
console.log(menor([5, 3, 8, 1, 9]));
// Devuelve el primer carácter de un string
function primero(bbb) {
    return bbb.charAt(0);
}
console.log(primero("coca"));
// Elimina espacios al inicio y final de un string
function qsy(kk) {
    return kk.trim();
}
console.log(qsy("   hola bb   ")); // "hola bb"
// Busca el primer número mayor a 20 en un array
function buscarmayorque20(yo) {
    return yo.find(function (num) {
        return num > 20;
    });
}
console.log(buscarmayorque20([1, 34]));
// Verifica si todos los números son mayores a 10
function ca(ye) {
    return ye.every(function (na) {
        return na > 10;
    });
}
console.log(ca([12, 15]));
// Verifica si el array contiene el número 5
var loris = function (edgar) { return edgar.includes(5); };
console.log(loris([1, 5, 6]));
// Devuelve los primeros 5 elementos de un array
function sipi(nop) {
    return nop.slice(0, 5);
}
console.log(sipi([1, 2, 3, 4, 5, 6]));
// Elimina el elemento en la posición 2 del array
var yusepi = function (di) { return di.splice(2, 1); };
console.log(yusepi([1, 2, 3, 4]));
// Verifica si el string contiene "cocaina"
var lorisi = function (edgar) { return edgar.includes("cocaina"); };
console.log(lorisi("me gusta la"));
// Verifica si el string empieza con "hola"
function didi(uber) {
    return uber.startsWith("hola");
}
console.log(didi("hola me encanta la mayonesa"));
// Verifica si el string termina con "tqm"
var mayonesa = function (ketchup) { return ketchup.endsWith("tqm"); };
console.log(mayonesa("sisiissi tqm"));
// Convierte el string a mayúsculas
function bbsita(lean) {
    return lean.toUpperCase();
}
console.log(bbsita("si"));
// Convierte el string a minúsculas
var naynaynay = function (coco) { return coco.toLowerCase(); };
console.log(naynaynay("ME ENCANTAAA"));
// Reemplaza "queso" por "si" en el string
var nose = function (sise) { return sise.replace("queso", "si"); };
console.log(nose("queso"));
// Multiplica cada elemento del array por 2
function flaco(me) {
    return me.map(function (e) { return e * 2; });
}
console.log(flaco([1, 2, 3, 4]));
// Suma todos los elementos del array
function pami(no) {
    return no.reduce(function (siyo, situ) { return siyo + situ; }, 0);
}
console.log(pami([1, 2, 3, 4, 15]));
//Usa una función flecha con some() para verificar si hay algún número negativo.
var joa = function (isaac) { return isaac.some(function (n) { return n > 0; }); };
console.log(joa([1, 2, 3, 4, -5]));
//Escribe una función flecha que use reverse() para invertir el orden de un array.
var ismael = function (ed) { return ed.reverse(); };
console.log(ismael([1, 2, 3, 4]));
