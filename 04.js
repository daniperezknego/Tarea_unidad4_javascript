//Recorrer un array de numeros y devuelva el mayor.


const numeros = [15, 658, 365, 587, 965, 41];

let mayor = 0;

for (let i = 0; i < numeros.length; i++)
{if(numeros [i] > mayor) {mayor = numeros [i]}



}

console.log(`El mayor de estos numeros ${numeros} es ${mayor}`);