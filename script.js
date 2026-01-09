const loadBtn = document.getElementById("loadBtn");
const usersDiv = document.getElementById("users");

loadBtn.addEventListener("click", fetchUsers);

async function fetchUsers() {
  usersDiv.innerHTML = "Loading...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();

    displayUsers(data);
  } catch (error) {
    usersDiv.innerHTML = "Error fetching data!";
    console.log(error);
  }
}

function displayUsers(users) {
  usersDiv.innerHTML = "";

  users.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("user-card");

    card.innerHTML = `
      <h3>${user.name}</h3>
      <p><b>Email:</b> ${user.email}</p>
      <p><b>City:</b> ${user.address.city}</p>
      <p><b>Phone:<b/> ${user.phone}</p>
      
    `;

    usersDiv.appendChild(card);
  });
}
