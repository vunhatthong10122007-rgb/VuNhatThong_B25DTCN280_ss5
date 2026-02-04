let nameBook=[];
let how;

while(true){
    how = prompt("Bạn muốn trả bao nhiêu cuốn sách ? ");

    if(!isNaN(how) && how > 0){
        break;
    }else{
        alert("lỗi! nhập lại số nguyên và > 0 ");
    }
}

for (let i = 0; i < how; i++) {
    let book = prompt(`nhập tên cuốn sách ${i+1}`);
    nameBook.push(book);
}
console.log(`tổng các sách đã trả là: ${nameBook.length}`);
console.log("danh sách sách đã trả là :");

for (let j = 0; j < how; j++) {
    console.log(`${j+1}.${nameBook[j]}`);
    
}
