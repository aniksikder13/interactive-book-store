export function getData(name){
    const rawData = localStorage.getItem(name)
    if(rawData){
        return JSON.parse(rawData)
    }
    return null
}