//selecting popup overlay popub box button
var popupoverlay = document.querySelector(".popup-overlay")
var popupbox = document.querySelector(".popup-box")
var addpopupbutton = document.getElementById("add-popup-button")

addpopupbutton.addEventListener("click", function(){
    popupoverlay.style.display="block"
    popupbox.style.display="block"
})

//selecting cancel button
var cancelbutton = document.getElementById("cancel-book")
cancelbutton.addEventListener("click", function(event){
    event.preventDefault()
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})

//select container, addbook, book-title-input, book-author-input, book-description-input
var container = document.querySelector(".container")
var addbook = document.getElementById("add-book")
var book_title_input = document.getElementById("book-title-input")
var book_author_input = document.getElementById("book-author-input")
var book_description_input = document.getElementById("book-description-input")

addbook.addEventListener("click",function(event){
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class", "book-container")
    div.innerHTML=`<h2>${book_title_input.value}</h2>
            <h5>${book_author_input.value}</h5>
            <p>${book_description_input.value}</p>
            <button onclick="deletebook(event)">Delete</button>`
    container.append(div)
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})

function deletebook(event){
    event.target.parentElement.remove()
}