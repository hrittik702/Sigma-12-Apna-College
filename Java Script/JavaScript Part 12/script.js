const greet = async (name)=>{
    if(name==undefined) throw "name is not defined!";
    return `hello! ${name}`;
}

// greet('hrittik')
// .then((result)=>{
//     console.log(result);
//     return greet();
// }) .then((result)=>{
//     console.log(result);
// }) 
// .catch((error)=>{
//     console.log(error);
// })

async function getNum() {
    return new Promise ((resolve,reject)=>{
        setTimeout(() => {
            let num = Math.floor(Math.random()*100)+1;
            console.log(num);
            resolve();
        }, 1000);
    })
}

async function demo () {
    getNum();
    getNum();
    getNum();
}

async function demo2 () {
    await etNum();
    await getNum();
    getNum();
}


// TODO : API Calling
let details = '{ "name" : "hrittik", "phone" : "902690205" }';
let validDetails = JSON.parse(details);
console.log(validDetails);

let student = {
    name : "hrittik maurya",
    phone : 9026990205,
}

let api = JSON.stringify(student);
console.log(api);

let url = 'https://catfact.ninja/fact';
fetch(url).then((result)=>{
    console.log(result);
    return result.json();
}) .then((result)=>{
    console.log(result.fact);
})
 .catch((reject)=>{
    console.log("error -",reject);
})