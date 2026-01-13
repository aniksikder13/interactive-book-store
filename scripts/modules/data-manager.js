import { getData } from "./localstorage-manager.js";

export function createData(form){
    const inputs = form.querySelectorAll('input')

    // Extract data from input nodes
    const result = {}
    result['id'] = Date.now()
    for(const input of inputs){
        result[input.name] = input.value.trim()
        input.value=''
    }

    // get data from localstorage
    let data = getData('book_data') ?? []

    // check exist data
    const exist_data = data?.find(item => item.author === result.author && item.book_name === result.book_name)
    if (exist_data) {
        document.querySelector('dialog').setAttribute('open', 'true')
        return
    };
    // Add data
    data.unshift(result)

    localStorage.setItem('book_data', JSON.stringify(data))
}

