const form = document.querySelector("form");
const inp1 = document.querySelector("#name");
const inp2 = document.querySelector("#email");
const users = document.querySelector(".users");
const url = document.querySelector("#url");

let usersData = [];

const ui = () => {
  users.innerHTML = "";
  usersData.forEach((elem, index) => {
    users.innerHTML += `<div class="user_card">
              <div class="img_box">
                <img
                  src="${elem.image}"
                  alt="image here"
                />
              </div>
              <div class="text">
                <h3>Name - ${elem.name}</h3>
                <p>Email - ${elem.email}</p>
              </div>
              <div class="actions">
          <button id="edit">Edit</button>
          <button onclick="deleteCard(${index})" id="del">Delete</button>
        </div>
            </div>`;
  });
};

ui();

form.addEventListener("submit", (events) => {
  events.preventDefault();
  let name = inp1.value;
  let email = inp2.value;
  let image = url.value;

  if (name.trim() === "" && email.trim() === "" && image.trim() === "") return;

  usersData.push({
    name,
    email,
    image,
  });

  ui();

  form.reset();
});

let deleteCard = (index) => {
  usersData.splice(index, 1)
  ui();
};