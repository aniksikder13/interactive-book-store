import { createData } from "./modules/data-manager.js";
import { loadBookTable } from "./modules/dom.js";
import { getData } from "./modules/localstorage-manager.js";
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

// Delete Data from
document.querySelector('#book-table-body').addEventListener('click', event => {
    if(event.target.tagName === 'BUTTON'){
        const nodeId = event.target.getAttribute('node-id')
        let data = getData('book_data')
        data = data.filter(item => item.id !== +nodeId)
        localStorage.setItem('book_data', JSON.stringify(data))
        loadBookTable()
    }
})

// Initial first laod
window.onload = () => loadBookTable()