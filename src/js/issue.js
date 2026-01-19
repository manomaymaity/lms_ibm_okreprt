// show all books on issue page
function showIssueBooks() {
    let list = document.getElementById("issueList");
    list.innerHTML = "";

    for (let i = 0; i < books.length; i++) {
        let statusText = books[i].issued ? "Issued" : "Available";
        let buttonText = books[i].issued ? "Return" : "Issue";

        list.innerHTML += `
      <tr>
        <td>${i + 1}</td>

        <td>
          <a href="detail.html?index=${i}">
            ${books[i].name}
          </a>
        </td>

        <td class="${statusText.toLowerCase()}">
          ${statusText}
        </td>

        <td>
          <button onclick="changeStatus(${i})">
            ${buttonText}
          </button>
        </td>
      </tr>
    `;
    }
}

// issue or return book
function changeStatus(index) {

    // ISSUE BOOK
    if (books[index].issued === false) {

        let name = prompt("Enter student name");
        let mobile = prompt("Enter mobile number");
        let date = prompt("Enter issue date");

        if (!name || !mobile || !date) {
            alert("All details are required");
            return;
        }

        books[index].issued = true;
        books[index].issuedTo = name;
        books[index].mobile = mobile;
        books[index].issueDate = date;
    }

    // RETURN BOOK
    else {
        let section = prompt("Enter section (A-Z)", books[index].section);
        let shelf = prompt("Enter shelf number (1-50)", books[index].shelf);

        if (!section || !shelf) {
            alert("Section and shelf are required");
            return;
        }

        books[index].issued = false;
        books[index].section = section;
        books[index].shelf = shelf;
        books[index].issuedTo = "";
        books[index].mobile = "";
        books[index].issueDate = "";
    }

    saveBooks();
    showIssueBooks();
}

// load books after page load
document.addEventListener("DOMContentLoaded", function () {
    showIssueBooks();
});