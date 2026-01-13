import { getData } from "./localstorage-manager.js";
const tableBody = document.querySelector('#book-table-body')

export function loadBookTable(){
    const data = getData('book_data')
    tableBody.innerHTML=''
    if(data && data?.length > 0) {
        data.forEach(element => {
            const row = document.createElement('tr')
            row.innerHTML = `
             <td>${element.book_name}</td>
            <td>${element.author}</td>
            <td><button node-id=${element.id} class="secondary">Delete</button></td>
            `
            tableBody.appendChild(row)
        });
    } else {
        const row = document.createElement('tr')
        row.innerHTML = '<td colspan="4" style="color: blueviolet;">No Book added yet.</td>'
        tableBody.appendChild(row)
    }
}