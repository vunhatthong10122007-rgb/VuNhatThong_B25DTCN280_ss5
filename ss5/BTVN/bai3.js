let booksId = [];
let booksName = [];
let bookStatus = [];

let books;
let id, name, status;
let choice;
let fixedCount = 0;
let deletedCount = 0;

while (true) {
    books = Number(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"));
    if (!isNaN(books) && books > 0) {
        break;
    } else {
        alert("Lỗi! Nhập số nguyên dương");
    }
}

for (let i = 0; i < books; i++) {

    while (true) {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`).trim().toUpperCase();
        if (id !== "") break;
        alert("Không được để trống");
    }
    booksId.push(id);

    while (true) {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`).trim();
        if (name !== "") break;
        alert("Không được để trống");
    }
    booksName.push(name);

    while (true) {
        status = Number(prompt(
            "Nhập tình trạng:\n" +
            "1: Hỏng nhẹ\n" +
            "2: Hỏng nặng\n" +
            "3: Cần sửa gấp"
        ));

        if (status === 1) {
            bookStatus.push("Hỏng nhẹ");
            break;
        } else if (status === 2) {
            bookStatus.push("Hỏng nặng");
            break;
        } else if (status === 3) {
            bookStatus.push("Cần sửa gấp");
            break;
        } else {
            alert("Chọn sai, nhập lại");
        }
    }
}

console.log(`Danh sách ban đầu (${booksId.length} cuốn):`);
for (let i = 0; i < booksId.length; i++) {
    console.log(`${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`);
}

while (true) {
    choice = Number(prompt(
        "1: Sửa tình trạng sách\n" +
        "2: Xóa sách khỏi danh sách\n" +
        "0: Kết thúc"
    ));

    if (choice === 0) break;

    if (choice === 1) {
        let search = prompt("Nhập mã sách cần sửa:").trim().toLocaleLowerCaseCase();
        let found = false;

        for (let i = 0; i < booksId.length; i++) {
            if (search === booksId[i]) {
                found = true;

                let newStatus;
                while (true) {
                    newStatus = Number(prompt(
                        "Chọn tình trạng mới:\n" +
                        "1: Hỏng nhẹ\n" +
                        "2: Hỏng nặng\n" +
                        "3: Cần sửa gấp\n" +
                        "4: Đã sửa xong\n" +
                        "5: Loại bỏ"
                    ));

                    if (newStatus >= 1 && newStatus <= 5) break;
                    alert("Nhập sai!");
                }

                if (newStatus === 1) bookStatus[i] = "Hỏng nhẹ";
                else if (newStatus === 2) bookStatus[i] = "Hỏng nặng";
                else if (newStatus === 3) bookStatus[i] = "Cần sửa gấp";
                else if (newStatus === 4) {
                    bookStatus[i] = "Đã sửa xong";
                    fixedCount++;
                } else {
                    bookStatus[i] = "Loại bỏ";
                    deletedCount++;
                }

                alert("Đã cập nhật");
                break;
            }
        }

        if (!found) alert("Không tìm thấy mã sách");

    } else if (choice === 2) {
        let delId = prompt("Nhập mã sách cần xóa:").trim().toLocaleLowerCaseCase();
        let found = false;

        for (let i = 0; i < booksId.length; i++) {
            if (delId === booksId[i]) {
                booksId.splice(i, 1);
                booksName.splice(i, 1);
                bookStatus.splice(i, 1);
                found = true;
                alert("Đã xóa sách");
                break;
            }
        }

        if (!found) alert("Không tìm thấy mã sách");

    } else {
        alert("Chọn sai chức năng");
    }
}

console.log("----- BÁO CÁO CUỐI -----");
console.log(`Số sách còn lại: ${booksId.length}`);
console.log(`Số sách đã sửa xong: ${fixedCount}`);
console.log(`Số sách bị loại bỏ: ${deletedCount}`);

for (let i = 0; i < booksId.length; i++) {
    console.log(`${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`);
}
