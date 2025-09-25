let lori:string='lorianna';
console.log(lori);

let ide:string='hola';
console.log(ide);

let miranda:number=2;
console.log(miranda);

let ale=true;
console.log(ale);

const msg: string ='hola mundo';

// Suma dos números
let suma = (a:number,b:number):number=> a + b ;
console.log(suma(5,10));

// Filtra los números pares de un array
const bb = (cari: number[]) => cari.filter(x => x % 2 === 0);
console.log(bb([1, 2, 3, 4, 5, 6]));

// Repite una palabra 3 veces
const mibb = (palabra: string) => palabra.repeat(3);
console.log(mibb("me queme "));

// Verifica si todos los números son mayores a 10
function mayor(lista: number[]) {
  return lista.every(n => n > 10);
}
console.log(mayor([11, 12, 13])); 
 
// Devuelve el número más grande de un array
const menor = (nums: number[]) => Math.max(...nums);
console.log(menor([5, 3, 8, 1, 9]));

// Devuelve el primer carácter de un string
function primero(bbb: string) {
  return bbb.charAt(0);
}
console.log(primero("coca")); 

// Elimina espacios al inicio y final de un string
function qsy(kk: string) {
  return kk.trim();
}
console.log(qsy("   hola bb   ")); // "hola bb"

// Busca el primer número mayor a 20 en un array
function buscarmayorque20(yo:number[]){
  return yo.find(function(num) {
    return num > 20; 
  })
}
console.log(buscarmayorque20([1,34]));

// Verifica si todos los números son mayores a 10
function ca(ye:number[]){
  return ye.every(function(na){
    return na > 10;
  })
}
console.log(ca([12,15]));

// Verifica si el array contiene el número 5
const loris =(edgar:number[]) => edgar.includes(5);
console.log(loris([1,5,6]));

// Devuelve los primeros 5 elementos de un array
function sipi(nop:number[]){
  return nop.slice(0,5);
}
console.log(sipi([1,2,3,4,5,6]));

// Elimina el elemento en la posición 2 del array
const yusepi =(di:number[]) => di.splice(2,1);
console.log(yusepi([1,2,3,4]));

// Verifica si el string contiene "cocaina"
const lorisi =(edgar:string) => edgar.includes("cocaina")
console.log(lorisi("me gusta la"));

// Verifica si el string empieza con "hola"
function didi(uber:string){
  return uber.startsWith("hola")
}
console.log(didi("hola me encanta la mayonesa"));

// Verifica si el string termina con "tqm"
const mayonesa =(ketchup:string) => ketchup.endsWith("tqm")
console.log(mayonesa("sisiissi tqm"));

// Convierte el string a mayúsculas
function bbsita(lean:string){
  return lean.toUpperCase();
}
console.log(bbsita("si"));

// Convierte el string a minúsculas
const naynaynay = (coco:string) => coco.toLowerCase();
console.log(naynaynay("ME ENCANTAAA"));

// Reemplaza "queso" por "si" en el string
const nose = (sise:string) => sise.replace("queso","si");
console.log(nose("queso"));            

// Multiplica cada elemento del array por 2
function flaco(me:number[]){
  return me.map( e => e * 2);
}
console.log(flaco([1,2,3,4]));

// Suma todos los elementos del array
function pami(no:number[]){
  return no.reduce((siyo, situ) => siyo + situ,0);                                                                                
}
console.log(pami([1,2,3,4,15]));

//Usa una función flecha con some() para verificar si hay algún número negativo.
const joa = (isaac:number []) => isaac.some( n=> n > 0);
console.log(joa([1,2,3,4,-5]));


//Escribe una función flecha que use reverse() para invertir el orden de un array.

const ismael =(ed:number[]) => ed.reverse();
console.log(ismael([1,2,3,4]));