let booksID = [];
let booksName = [];
let inventoryQuantity = [];
let count = 0;

let amount;
do {
    amount = Number(prompt("Nhập số lượng sách phải cập nhật"));
    if (isNaN(amount) || amount < 1) {
        alert("Chỉ được nhập số nguyên dương");
    } else {
        break;
    }
} while (true);

for (let i = 0; i < amount; i++) {
    booksID[i] = prompt("Nhập mã sách");
    booksName[i] = prompt("Nhập tên sách");

    inventoryQuantity[i] = Number(prompt("Nhập số lượng sách"));
    while (isNaN(inventoryQuantity[i]) || inventoryQuantity[i] < 0) {
        inventoryQuantity[i] = Number(prompt("Nhập lại số lượng sách (>= 0)"));
    }

    if (inventoryQuantity[i] <= 5) {
        count++;
    }
}

console.log("Danh sách cần xem xét bổ sung:");
for (let i = 0; i < amount; i++) {
    if (inventoryQuantity[i] <= 5) {
        console.log(`${i + 1}. Mã: ${booksID[i]} - Tên: ${booksName[i]} - SL: ${inventoryQuantity[i]}`);
    }
}

console.log(`Số sách có tồn kho <= 5: ${count}`);

console.log("Số sách có tồn kho bằng 0:");
for (let i = 0; i < amount; i++) {
    if (inventoryQuantity[i] == 0) {
        console.log(booksID[i]);
    }
}
