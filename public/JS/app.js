

let btn = document.querySelector(".AddBtn");

let container = document.querySelector(".container");

let count = 0;

btn.addEventListener("click",()=>{





    console.log("button clicked");

    btn.style.backgroundColor="rgba(10, 157, 40, 1)";

    setTimeout(()=>{

        btn.style.backgroundColor=" rgb(125, 228, 149)"
    },200);




    let note =  document.createElement("input");
    note.placeholder="   enter your notes";

    note.className=`${count}`;
   
   count++;
   
    container.appendChild(note);

    // if(note.className != `${count}`){

    //     container.removeChild(note);
    // }

    


    note.addEventListener("keydown",(event)=>{
        

         if(event.key === "Enter"){

          
         let newNote = document.createElement("p");
         let del = document.createElement("button");

         

         del.className = "delete";
         del.innerHTML ="X";

        newNote.innerText = note.value;
        
        container.appendChild(newNote);
        newNote.appendChild(del);

        note.value=null;

        del.addEventListener("click",()=>{

            container.removeChild(newNote);
        });
    
         container.removeChild(note);
    }
    });


   

});





