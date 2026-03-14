function showhide(numero){

            let array = [1, 2, 3];
        
        for (let i of array){
            let value = document.getElementById(numero);
            if (i == numero && value.className == "panel"){

                value.classList.add("visible");
            } else{
                value.classList.remove("visible");
            }
        }
        
    }
