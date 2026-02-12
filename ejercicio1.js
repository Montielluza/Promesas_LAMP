function saludar(nombre){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            if(nombre === "Adry"){
                resolve( "Hola " + nombre + " bienvenida");
            }else{
                reject("No te conozco")
            }

        },2000);
    });
}

    saludar("Adry")
    .then((mensaje) => {
    console.log(mensaje);
    })
    .catch((error) => {
    console.error(error);
    });