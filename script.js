let createNotes = document.querySelector('.create-btn');
let mainContainer = document.querySelector('.main-container');

function saveNotes(){         
    localStorage.setItem("notes", mainContainer.innerHTML);
}

function loadNotes(){
    let saveNotes=localStorage.getItem("notes");

    if(saveNotes){
        mainContainer.innerHTML=saveNotes;
    }
}
loadNotes();

createNotes = document.querySelector('.create-btn');

document.addEventListener("keyup",saveNotes);

createNotes.addEventListener('click', function () {

    let notesContainer = document.createElement("div");
    let Text = document.createElement("p");
    let deletebtn = document.createElement("button");


    notesContainer.classList.add('notes-container');
    Text.classList.add('notes-input');

    deletebtn.textContent = "Delete";
    deletebtn.classList.add('delete-btn');
    notesContainer.appendChild(deletebtn);

    Text.setAttribute("contenteditable", "true");
    

    mainContainer.appendChild(notesContainer).appendChild(Text);

    saveNotes();

});

mainContainer.addEventListener('click',function(e){

    if (e.target.classList.contains("delete-btn")){
        e.target.parentElement.remove();
        saveNotes();
    }
})



