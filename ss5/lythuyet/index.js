console.log("hello");

// // cách khởi lại mảng
// let listNumber = [1,2,3,4,5,6,7];
// let number =[];

// // lấy hía trị tỏng mảng
// // tại chỉ số index = 3
// console.log(listNumber[3]);

// // cập nhập giá trị tronng mảng 
// // cập nật phần tử thứ 5 (index = 4)
// listNumber[4] = 10;
// console.log(`phần tử sau cập nhật là ${listNumber[4]}`);

// // xoá giá trị trong mảng 
// // xoá tại đầu mảng : .shift()
// console.log(`${listNumber} : ${listNumber.length}`);
// listNumber.shift();
// console.log(listNumber);
// // xáo phần tử tại cuối mảng: .pop()
// console.log(`${listNumber} : ${listNumber.length}`);
// listNumber.pop();
// console.log(listNumber);

// // xoá phần tử tại vị trí bất kì
// console.log(`${listNumber} : ${listNumber.length}`);
// listNumber.splice(3,1);
// console.log(listNumber);

// // chèn giá trị vào mảng
// console.log(`${listNumber} : ${listNumber.length}`);
// listNumber.splice(2,0,10);
// console.log(listNumber);

// 
let listNumber = [1,2,3,4,5,6,7];
let number =[];

// let sum = 0;
// for (let index = 0; index < listNumber.length; index++) {
//     console.log(`phần tử thứ ${index+1} = ${listNumber[index]}`);
//     sum += listNumber[index];

// }
// console.log(sum / listNumber.length);

for (const index in listNumber) {
    console.log(index);
}

for (const value of listNumber) {
    console.log(value);
    
}


