
// fetch method  always return promise(pending ,resolve,) ,asynchornus (GET ,POST,PUT ,DELETE,UPDATE)
// nature of fetch by default is GET


let fetchdata = async () => {
    try{
    let url = 'http://localhost:3000/movieticket';
    let res = await fetch(url, { method: 'GET' });
    let data = await res.json();
    shdata(data)
    }
    catch(err){
    console.log(err)
    
}}
let shdata = (data) => {
    const tbody = document.querySelector('#hii tbody');
    tbody.innerHTML = ''; // Clear previous rows

    data.forEach((e) => {
        tbody.innerHTML += `
            <tr>
                <td>${e.name}</td>
                <td>${e.age}</td>
                <td>${e.location}</td>
                <td>${e.person}</td>
                <td>${e.price * e.person}</td>
                <td onclick="delet('${e.id}')">Delete</td>
                <td onclick="formopen('${e.id}')">Edit</td>

            </tr>
        `;
    });

}

// let deletnotify = (id) => swal({
//   title: "Are you sure?",
//   text: "Once deleted, you will not be able to recover this imaginary file!",
//   icon: "warning",
//   buttons: true,
//   dangerMode: true,
// })
// .then((willDelete) => {
    
    
//   if (willDelete) {
//     delet(id)
//     swal("Poof! Your imaginary file has been deleted!", {
//       icon: "success",
//     });
//   } else {
//     swal("Your imaginary file is safe!");
//   }
// });



// DELETE
let delet = async (id) => {
    let url = `http://localhost:3000/movieticket/${id}`;
    await fetch(url, { method: 'DELETE' });
    fetchdata(); // refresh table
};

// POST
let book = () => {
    let Name = document.querySelector("#name").value.trim();
    let Age = document.querySelector("#age").value.trim();
    let Location = document.querySelector("#location").value.trim();
    let Person = document.querySelector("#person").value.trim();
    
    let url = 'http://localhost:3000/movieticket';

    fetch(url, {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            "name": Name,
            "age": Age,
            "location": Location,
            "person": Person,
            "price": 500
        })
    })
    location.href="CRUD.html"

    return false; // prevent reload
};

// OPEN EDIT FORM
let formopen = async (id) => {
    let url = `http://localhost:3000/movieticket/${id}`; // fetch only one record
    let res = await fetch(url, { method: 'GET' });
    let data = await res.json();

    document.querySelector('#formshow').innerHTML = `
        <h1>Edit Booking</h1>
        <form onsubmit="return finalup('${id}')">
            <p>Enter Name: <input type="text" id="upname" value="${data.name}"></p>
            <p>Enter Age: <input type="text" id="upage" value="${data.age}"></p>
            <p>Enter Location: <input type="text" id="uplocation" value="${data.location}"></p>
            <p>Enter Person: <input type="text" id="upperson" value="${data.person}"></p>
            <input type="submit" value="Update">
        </form>
    `;
};

// PUT (UPDATE)
let finalup = (id) => {
    let Name = document.querySelector("#upname").value.trim();
    let Age = document.querySelector("#upage").value.trim();
    let Location = document.querySelector("#uplocation").value.trim();
    let Person = document.querySelector("#upperson").value.trim();
    
    let url = `http://localhost:3000/movieticket/${id}`;

    fetch(url, {
        method: 'PUT',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: Name,
            age: Age,
            location: Location,
            person: Person,
            price: 500
        })
    }).then(() => {
        fetchdata(); // refresh table
        document.querySelector('#formshow').innerHTML = ''; // clear form
    });

    return false; // prevent reload
};
