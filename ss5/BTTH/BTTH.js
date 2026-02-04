let books = ["Nhà giả kim", "Đắc nhân tâm", "Tuần làm việc 4 giờ"];
let choice;

do {
    choice = Number(prompt(
        "chon chức năng :\n" +
        "1. hiển thị sách\n" +
        "2. thêm sách mới\n" +
        "3. mượn sách\n" +
        "4. cập nhật\n" +
        "5. sắp xếp\n" +
        "0. thoát"
    ));

    switch (choice) {
        case 1:
            for (let i = 0; i < books.length; i++) {
                console.log(`sách ${i + 1} : ${books[i]}`);
            }
            break;

        case 2:
            let newBook = prompt("tên sách");
            books[books.length] = newBook;
            alert("đã thêm thành công");
            break;

        case 3:
            let seachBook = prompt("nhập tên sách muốn tìm");
            let flag = 0;

            seachBook = seachBook.toLowerCase();

            for (let j = 0; j < books.length; j++) {
                if (books[j].toLowerCase().includes(seachBook)) {
                    alert(`sách ${books[j]} có trong thư viện ở vị trí ${j + 1}`);
                    flag = 1;
                    break;
                }
            }

            if (flag == 0) {
                alert("không có sách trong thư viện");
            }
            break;

        case 4:
            let flag1 = 0;
            let updateBook = prompt("nhập tên sách muốn cập nhật");
            updateBook = updateBook.toLowerCase();

            for (let k = 0; k < books.length; k++) {
                if (books[k].toLowerCase().includes(updateBook)) {
                    alert(`sách ${books[k]} ở vị trí ${k + 1}`);
                    books[k] = prompt("bạn muốn đổi thành:");
                    flag1 = 1;
                    break;
                }
            }

            if (flag1 == 0) {
                alert("không có sách trong thư viện");
            }
            break;

        case 5:
            books.sort((a, b) => a.localeCompare(b, "vi"));
            console.log("Danh sách sau khi sắp xếp:");
            console.log(books);
            break;

        case 0:
            alert("thoát chương trình");
            break;

        default:
            alert("chọn sai chức năng");
    }

} while (choice != 0);
