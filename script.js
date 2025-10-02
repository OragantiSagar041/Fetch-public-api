const userContainer = document.getElementById("user-container");
const reloadBtn = document.getElementById("reloadBtn");
const searchInput = document.getElementById("searchInput");

let usersData = [];

// Fetch Users Function
async function fetchUsers() {
  userContainer.innerHTML = `<div class="spinner"></div>`;

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    usersData = await response.json();
    displayUsers(usersData);

  } catch (error) {
    userContainer.innerHTML = `
      <p class="error">⚠️ Failed to fetch data: ${error.message}</p>
      <button onclick="fetchUsers()">Retry</button>
    `;
  }
}

// Display Users
function displayUsers(users) {
  userContainer.innerHTML = "";

  if (users.length === 0) {
    userContainer.innerHTML = "<p>No users found.</p>";
    return;
  }

  users.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("user-card");
    card.innerHTML = `
      <h3>${user.name}</h3>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Phone:</strong> ${user.phone}</p>
      <p><strong>Company:</strong> ${user.company.name}</p>
      <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
    `;
    userContainer.appendChild(card);
  });
}

// Search Function
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = usersData.filter(
    user =>
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query)
  );
  displayUsers(filtered);
});

// Reload Button
reloadBtn.addEventListener("click", fetchUsers);

// Load users on page load
fetchUsers();
