// Task 2
const student = {
    ID: 1,
    name: "Ahmed Elnobey",
    age: 25,
    address: "luxor",
    skills: ["JavaScript", "React", "Node.js"],
    isLeader: true
};
console.log(student);
const userIdInput = document.createElement("input");
userIdInput.type = "number";
userIdInput.placeholder = "Enter User ID";
document.body.appendChild(userIdInput);
const displayButton = document.createElement("button");
displayButton.textContent = "Display User";
document.body.appendChild(displayButton);
const userInfoDiv = document.createElement("div");
document.body.appendChild(userInfoDiv);
const dropdown = document.createElement("select");
document.body.appendChild(dropdown);
const dropdownInfoDiv = document.createElement("div");
document.body.appendChild(dropdownInfoDiv);

displayButton.addEventListener("click", () => {
    const userId = userIdInput.value;
    if (userId) {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", "https://reqres.in/api/users/" + userId);
        xhr.onreadystatechange = () => {
            if (xhr.readyState === 4 && xhr.status === 200) {
                const data = JSON.parse(xhr.responseText);
                
                userInfoDiv.innerHTML = 
                    "<p>First Name: " + data.data.first_name + "</p>" +
                    "<p>Last Name: " + data.data.last_name + "</p>" +
                    "<img src='" + data.data.avatar + "' alt='User Avatar' />";
            }
        };
        xhr.send();
    }
});

const fetchAllUsers = () => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "https://reqres.in/api/users");
    xhr.onreadystatechange = () => {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
                dropdown.innerHTML = "<option value=''>Select a user</option>";
                data.data.forEach(user => {
                    const option = document.createElement("option");
                    option.value = user.id;
                    option.textContent = user.first_name + " " + user.last_name;
                    dropdown.appendChild(option);
                });
        }
    };
    xhr.send();
};

dropdown.addEventListener("change", () => {
    const userId = dropdown.value;
    if (userId) {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", "https://reqres.in/api/users/" + userId);
        xhr.onreadystatechange = () => {
            if (xhr.readyState === 4 && xhr.status === 200) {
                const data = JSON.parse(xhr.responseText);
                    dropdownInfoDiv.innerHTML = 
                        "<p>First Name: " + data.data.first_name + "</p>" +
                        "<p>Last Name: " + data.data.last_name + "</p>" +
                        "<img src='" + data.data.avatar + "' alt='User Avatar' />";
            }
        };
        xhr.send();
    } else {
        dropdownInfoDiv.innerHTML = "";
    }
});
fetchAllUsers();
