import { createData } from "./modules/data-manager.js";
import { loadBookTable } from "./modules/dom.js";
const createBookForm = document.getElementById('create-book-form');

// Create data to storage
createBookForm.addEventListener('submit', event=> {
    event.preventDefault()
    createData(createBookForm)
    loadBookTable()
})

// Close modal
document.querySelector('#close-modal').addEventListener('click', () => {
    document.querySelector('dialog').close()
})

// Initial first laod
window.onload = () => loadBookTable()