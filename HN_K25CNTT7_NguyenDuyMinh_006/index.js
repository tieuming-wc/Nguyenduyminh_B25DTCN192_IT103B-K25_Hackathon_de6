let books = [
  {
    id: "P101",
    namebook: "conan",
    name: "Nguyễn Duy Minh",
    price: "100",
    category: "Novel",
  },
  {
    id: "P102",
    namebook: "microeconomics",
    name: "Nguyễn Thành",
    price: "100",
    category: "Economics",
  },
  {
    id: "P103",
    namebook: "trace elements",
    name: "Lê Bảo",
    price: "100",
    category: "Science",
  },
  {
    id: "P105",
    namebook: "Hanoi 7 days and nights",
    name: "Hữu Chung",
    price: "100",
    category: "History",
  },
];
function validateStudent(id, namebook, name, price, category) {
  if (!id || !Id) return false;
  if (namebook || !namebook) return false;
  if (name || !name) return false;
  if (price < 0) return false;
  if (category || !category) return false;

  return true;
}
let nextId = 5;
// thêm sách
function addBook() {
  let id = Number(prompt("Nhập ID sách:"));
  if (books.find((b) => b.id === id)) {
    alert("ID đã tồn tại!");
    return;
  }
  let namebook = prompt("Nhập tên sách:");
  let name = prompt("Nhập tên tác giả: ");
  let price = Number(prompt("Nhập giá sách:"));
  let category = prompt("Nhập thể loại:");

  books.push({ id, namebook, name, price, category });

  alert("Thêm sách thành công!");
}
// xóa
function deleteBook() {
  let id = prompt("Nhập ID cần xóa:");
  let books = findBook(id);
  if (!books) {
    alert("Tên sách không tồn tại!");
    return;
  }

  let confirmDelete = confirm("Bạn có chắc muốn xóa?");
  if (!confirmDelete) {
    alert("sách không bị xóa khỏi kho.");
    return;
  }
  books.status = "inactive";
  books.deletedAt = Date.now();

  alert("Xóa sách thành công!");
}
// tìm sách theo ID
function searchBook() {
  let keyword = prompt("Nhập ID hoặc tên sách:");
  let result = books.filter(
    (b) =>
      b.id == keyword || b.name.toLowerCase().includes(keyword.toLowerCase()),
  );

  if (result.length === 0) {
    alert("Không tìm thấy!");
  } else {
    console.table(result);
  }
}
let choice;
function mainMenu() {
  while (choice !== 10) {
    choice = Number(
      prompt(`
       1.Add Book
       2.Delete Book
       3.Show list
       4.book correction
       5.find book
       6.Filter books by genre
       7.Calculate the total inventory value.
       8.Sort books by price
       9.Search for books by price range
       10.Exit    
        `),
    );
    switch (choice) {
      case 1: {
        addBook(); // thêm sách
        break;
      }
      case 2: {
        deleteBook(); //  xóa sách
        break;
      }
      case 3: {
        showList(); // hiển thị
        break;
      }
      case 4: {
        bookCorrection(); // cập nhật
        break;
      }
      case 5: {
        findBook(); // tìm sách
        break;
      }
      case 6: {
        FilterBooks(); // lọc theo thể loại
        break;
      }
      case 7: {
        totalBooks(); //tính tổng
        break;
      }
      case 8: {
        SortBooks(); // sắp xếp theo khoảng giá
        break;
      }
      case 9: {
        SearchBooks(); // tìm kiếm theo khoảng giá
        break;
      }
      case 10:
        alert("Đã thoát!!!!");
        break;
      default:
        alert("Lựa chọn không hợp lệ");
        break;
    }
  }
}
mainMenu();
