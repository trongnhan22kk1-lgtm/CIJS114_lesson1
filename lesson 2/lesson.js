const arr = ["a", "b"]

const empty =[1,2,3,4,5,6]

const defaulSizeArr = new Array(5)

const first = arr[0]
const second = arr[-1]

const [x,y,c] = [1,2,3,4,5]


arr[1] = 'c'
console.log(arr)

for (let i=0; i<empty.length; i++){
    const item = empty[i]
}

let fruits = ['Apple', 'Banana', 'Cherry'];

// Thêm một phần tử vào cuối mảng
fruits.push('Date');
fruits.push('Mango')
console.log(fruits); // Output: ['Apple', 'Banana', 'Cherry', 'Date']

// Xóa phần tử cuối cùng của mảng
fruits.pop();
console.log(fruits); // Output: ['Apple', 'Banana', 'Cherry']

// Xóa phần tử đầu tiên của mảng
fruits.shift();
console.log(fruits); // Output: ['Banana', 'Cherry']

// Thêm một phần tử vào đầu mảng
fruits.unshift('Apricot');
console.log(fruits); // Output: ['Apricot', 'Banana', 'Cherry']

// Sử dụng splice thao tác với phần tử qua vị trí

// Xoá một phần từ kể từ vị trí số 0
fruits.splice(0, 1);
console.log(fruits); // Output: ['Banana', 'Cherry']

// Thêm một phần tử kể từ vị trí số 1, không xoá phần tử nào
fruits.splice(1, 0, 'Lemon');
console.log(fruits); // Output: ['Banana', 'Lemon', 'Cherry']


const students = [{name:'Vân', age:20}, {name:'Nam', age:18}, {name:'Quang', age:19}]
console.log(students)

const studentsClass = students.map((item, index, arr) => {
    return {
        class: '10A5',
        ...item
    }
})
console.log(studentsClass)

const oldStudents = students.filter((item, index) => {
    if(item.age>18){
        return item
    }
})

console.log(oldStudents)

const firstStudent = students.find((item, index) => {
    if (item.age>18){
        return item
    }
})

console.log(firstStudent)

const indexOlderStudents = students.findIndex((item, index) => {
    if(item.age>18){
        return item
    }
})

console.log(indexOlderStudents)


const person = {
  name: "John",
  age: 30,
  job: "Developer"
};

// 'Chấm' tới thuộc tính cần lấy
console.log(person.name); // John

// Truyền tên thuộc tính cần lấy - bracket notation
// cú pháp này hữu ích khi xử lý các logic cần truyền biến để truy xuất giá trị hoặc các logic liên quan
console.log(person['name']);

// sử dụng cú pháp destructuring
const {name, age, job} = person;

// Xóa thuộc tính 
delete person.name
console.log(person)

// Vòng lặp for in 
for (const key in person) {
    console.log(key)
    person[key]
}

console.log(Object.values(person))
console.log(Object.keys(person))

const mergeObj = Object.assign({}, students, person)
console.log(mergeObj)

// Spread Operator
const mergeObj2 = {...students, ...person}