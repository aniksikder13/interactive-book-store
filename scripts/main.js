import { createData } from "./modules/data-manager.js";

const createBookForm = document.getElementById('create-book-form');

createBookForm.addEventListener('submit', event=> {
    event.preventDefault()

    createData(createBookForm)
})

// Close modal
document.querySelector('#close-modal').addEventListener('click', () => {
    document.querySelector('dialog').close()
})