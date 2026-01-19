// add new book
function addBook() {
  let input = document.getElementById("bookName");
  let name = input.value.trim();

  if (name === "") {
    alert("Please enter book name");
    return;
  }

  // ask section and shelf during adding book
  let section = prompt("Enter section (A-Z)");
  let shelf = prompt("Enter shelf number (1-50)");

  if (section === null || shelf === null || section === "" || shelf === "") {
    alert("Section and shelf are required");
    return;
  }

  let book = {
    name: name,
    issued: false,
    section: section,
    shelf: shelf,
    issuedTo: "",
    mobile: "",
    issueDate: ""
  };

  books.push(book);
  saveBooks();
  showBooks();

  input.value = "";
}

// remove book
function removeBook(index) {
  books.splice(index, 1);
  saveBooks();
  showBooks();
}

// add page show 
function showBooks(listToShow = books) {
  let list = document.getElementById("bookList");
  list.innerHTML = "";

  for (let i = 0; i < listToShow.length; i++) {
    list.innerHTML += `
      <tr>
        <td>${i + 1}</td>

        <td>
          <a href="detail.html?index=${i}">
            ${listToShow[i].name}
          </a>
        </td>

        <td>
          <button onclick="removeBook(${i})">Remove</button>
        </td>
      </tr>
    `;
  }
}

// enter to add
document.addEventListener("DOMContentLoaded", function () {
  let input = document.getElementById("bookName");

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      addBook();
    }
  });

  showBooks();
});