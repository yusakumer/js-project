const fetchDataAsync = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) {
        console.error("error");
    }
    const data = await res.json();
    console.log(data);

    data.forEach(user => {
        const idTdElem = document.createElement("td");
        idTdElem.textContent = user.id

        const nameTdElem = document.createElement("td");
        nameTdElem.textContent = user.name

        const usernameTdElem = document.createElement("td");
        usernameTdElem.textContent = user.username

        const phoneTdElem = document.createElement("td");
        phoneTdElem.textContent = user.phone

        const emailTdElem = document.createElement("td");
        emailTdElem.textContent = user.email

        const websiteTdElem = document.createElement("td");
        websiteTdElem.textContent = user.website

        const trElem = document.createElement("tr");
        trElem.appendChild(idTdElem);
        trElem.appendChild(nameTdElem);
        trElem.appendChild(usernameTdElem);
        trElem.appendChild(phoneTdElem);
        trElem.appendChild(emailTdElem);
        trElem.appendChild(websiteTdElem);

        const userListElem = document.getElementById("user-list");
        userListElem.appendChild(trElem);


    });
}


fetchDataAsync();