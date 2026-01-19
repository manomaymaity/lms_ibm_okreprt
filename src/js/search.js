function searchBook() {
  let text = document.getElementById("searchBox").value.toLowerCase();

  if (text === "") {
    showBooks();
    return;
  }

  let tempBooks = [];

  for (let i = 0; i < books.length; i++) {
    if (books[i].name.toLowerCase().includes(text)) {
      tempBooks.push(books[i]);
    }
  }

  if (tempBooks.length === 0) {
    alert("Book not found");
    showBooks();
    return;

  }

  showBooks(tempBooks);
}

// issue page 
function searchIssueBook() {
  let text = document.getElementById("searchBox").value.toLowerCase();

  if (text === "") {
    showIssueBooks();
    return;
  }

  let list = document.getElementById("issueList");
  list.innerHTML = "";

  let found = false;

  for (let i = 0; i < books.length; i++) {
    if (books[i].name.toLowerCase().includes(text)) {
      let status = books[i].issued ? "Issued" : "Available";
      let buttonText = books[i].issued ? "Return" : "Issue";

      list.innerHTML += `
        <tr>
          <td>${i + 1}</td>
          <td>
           <a href="detail.html?index=${i}">
            ${books[i].name}
           </a>
          </td>
          <td>${status}</td>
          <td>
            <button onclick="changeStatus(${i})">
              ${buttonText}
            </button>
          </td>
        </tr>
      `;
      found = true;
    }
  }

  if (!found) {
    alert("Book not found");
    showIssueBooks();
  }
}