let params = new URLSearchParams(window.location.search);
let index = params.get("index");

let box = document.getElementById("detailBox");

function showDetails() {
    let book = books[index];

    // when book is available
    if (book.issued === false) {
        box.innerHTML = `
      <p><b>Book Name:</b> ${book.name}</p>
      <p><b>Section:</b> ${book.section || "Not set"}</p>
      <p><b>Shelf:</b> ${book.shelf || "Not set"}</p>
    `;
    }
    // when book is issued
    else {
        box.innerHTML = `
      <p><b>Book Name:</b> ${book.name}</p>
      <p><b>Issued To:</b> ${book.issuedTo}</p>
      <p><b>Mobile No:</b> ${book.mobile}</p>
      <p><b>Date of Issue:</b> ${book.issueDate}</p>
    `;
    }
}

function editDetails() {
    let book = books[index];

    // edit available book info
    if (book.issued === false) {
        let sec = prompt("Enter Section (A-Z)", book.section);
        let sh = prompt("Enter Shelf (1-50)", book.shelf);

        if (sec !== null) book.section = sec;
        if (sh !== null) book.shelf = sh;
    }
    // edit issued book info
    else {
        let person = prompt("Enter issued to name", book.issuedTo);
        let mob = prompt("Enter mobile number", book.mobile);
        let date = prompt("Enter issue date", book.issueDate);

        if (person !== null) book.issuedTo = person;
        if (mob !== null) book.mobile = mob;
        if (date !== null) book.issueDate = date;
    }

    saveBooks();
    showDetails();
}

showDetails();