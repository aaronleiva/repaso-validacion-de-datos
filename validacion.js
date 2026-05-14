const formulario = document.getElementById("formulario");
if (formulario) {
        formulario.addEventListener('submit', function(event){
        event.preventDefault();
        const usuario = document.getElementById("usuario").value;
        const password = document.getElementById("password").value;
//CICLO DO-WHILE
        do{

        if(usuario === "ADMIN" ) {
        alert("Usuario valido");
        } else {
            alert("Usuario no valido");
    }
    do{
    if (password === "XABI"){
    alert("Contraseña valida");
    } else {
    alert("Contraseña no valida");
    }        
} while (password == "XABI");
} while(usuario == "ADMIN");

});
alert("Bienvenido usuario ADMIN");

}
