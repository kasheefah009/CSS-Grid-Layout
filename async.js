let success = true
const myPromise = new Promise ((resolve, reject) =>{
    if(success){
        resolve("Database connected")
    }else{
        reject("Connection failed")
    }
})

myPromise.then((result) => console.log(result)).catch((error) => console.log(error))

async function getItems() {
    try{
       const response = await fetch("https://dragonball-api.com/api/characters")
    //    console.log(response)
       const data = await response.json()
       console.log(data.items)
       const items = data.items
       items.map((item) => (
        console.log(item.name)
       ))
    }catch (err) {
       console.error(err)
    }
}
getItems()


const name = "kasheefah";

console.log(name.charAt(0).toUpperCase() + name.slice(1).toLowerCase())

