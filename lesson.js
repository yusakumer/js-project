fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {
        console.log(data)
    })
    .catch(err => console.log(err));

async function asyncFetch(url) {
    const res = await fetch(url);
    console.log(res)
}

asyncFetch("https://jsonplaceholder.typicode.com/users");