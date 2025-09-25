var lori = 'lorianna';
console.log(lori);
var ide = 'hola';
console.log(ide);
var miranda = 2;
console.log(miranda);
var ale = true;
console.log(ale);

const calculateage = (birthday)=>{

    var ageDifMs = Date.now()- birthday.getTime();
    var ageDate = new Date(ageDifMs);
    
    return Math.abs(ageDate.getUTCFullYear()-1970);
}
