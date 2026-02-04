let late = [];
let toDay ;

while (true) {
    toDay = Number(prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn? "));
    if(!isNaN(toDay) && toDay> 0){
        break;
    }else{
        alert("lỗi! nhập lại số nguyên và lơn hơn 0");
    }
}
for (let i = 0; i < toDay; i++) {
    let lateBook = prompt(`nhập tên cuốn sách trả muộn thứ ${i+1}:`);
    late.push(lateBook);
}
console.log(`tổng số sách bị trả muộn: ${late.length}`);
console.log("danh sách sách bị trả muộn:");
let arr ;
let count = 0; 
for (let j = 0; j < toDay; j++){
    console.log(`${j+1}.${late[j]}`);
    arr = late[j].split(""); 
    if (arr.length > 20) {
        count++;
    }  
}
console.log(`số lượng sách có tên dài hơn 20 kí tự là : ${count}`);




