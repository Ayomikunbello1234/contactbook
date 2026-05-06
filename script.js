document.addEventListener("DOMContentLoaded", function(){       


    console.log("js is loaded");
const button = document.getElementById('add-a-contact');
const clearbutton  = document.getElementById('clear');

clearbutton.addEventListener("click", function(){
    localStorage.removeItem("contacts");

    displayContacts();
});

button.addEventListener("click", function(){

    const firstname = document.getElementById('firstname').value;
    const lastname = document.getElementById('lastname').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;

    if (!firstname || !lastname || !phone || !email ||!address ){
        alert('input all the fields')
        return;
    }

    let contacts = JSON.parse(localStorage.getItem('contacts')) || [];

    const NewContacts = {
        firstname,
        lastname,
        phone,
        email,
        address
    };

    contacts.push(NewContacts);

    localStorage.setItem('contacts', JSON.stringify(contacts));

    displayContacts();

document.getElementById('firstname').value = "";    
document.getElementById('lastname').value= "";
document.getElementById('phone').value ="";
document.getElementById('email').value = "";
document.getElementById('address').value= "";

});

 function displayContacts() {

        let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
        const tableBody = document.getElementById("contactbody");

        // Clear previous rows
        tableBody.innerHTML = "";

        contacts.forEach(function (contact, index) {

            tableBody.innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${contact.firstname}</td>
                    <td>${contact.lastname}</td>
                    <td>${contact.phone}</td>
                    <td>${contact.address}</td>
                    <td>${contact.email}</td>
                </tr>
            `;
        });
    }

    // Run when page loads
  displayContacts();
});