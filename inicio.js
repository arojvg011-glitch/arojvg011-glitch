function loguear(){
    let cliente = document.getElementById("usuario");
    let contraseña = document.getElementById("password");

    if(cliente.value == "ClienteUCV" && contraseña.value == "Central_123"){
        window.location = "menu_cliente.html";
        return;
    } else if(cliente.value == "caja_01" && contraseña.value == "Cajero#123"){
        window.location = "caja.html";
        return;
    } else if(cliente.value == "adminRoot" && contraseña.value == "cafetinAdmin"){
        window.location = "Gestion.html";
        return;
    } else {
        alert("error!");
        cliente.value = "";
        contraseña.value = "";
    }
}