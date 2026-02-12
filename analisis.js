obtenerNumero()
.then((num) => {
multiplicarPorDos(num);
})
.then((resultado) => {
console.log(resultado);
});

/*
Responder:
¿Qué imprime? 
imprime undefined, es decir, que no se encuentra
¿Por qué? 
porque .then no esta retornando nada 
¿Qué faltó? 
el return multiplicarPorDos(num);
¿Qué retorna realmente .then()?  
retorna un valor || una nueva promesa sea verdadera o falsa*/