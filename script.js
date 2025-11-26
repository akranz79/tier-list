let draggedItem = null;

//  Evento quando começa a arrastar

document.addEventListener('dragstart', function(e) {
    if (e.target.classList.contains("item")){
        draggedItem = e.target;
        e.target.style.opacity = "0.7";
    }
});

// quando solta item

document.addEventListener("dragend", function(e) {
    if (e.target.classList.contains("item")) {
        draggedItem = null;
        e.target.style.opacity = "1";
    }
});

// permite que uma tier aceite elementos

document.querySelectorAll("tier-content, #items").forEach(zone => {
    zone.addEventListener("dragover", function(e){
        e.preventDefault();
    })

    zone.addEventListener("drop", function(e){
        if (draggedItem){
            this.appendChild(draggedItem);
        }
    });
});


