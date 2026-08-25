// Bài 1
const productInfo =(product, price) => {
    console.log(`Sản phẩm: ${product}. Giá: ${price} VND`)
    return 
}

// Bài 2
const greet = (name) => {
    console.log(`Xin chào. ${name}`)
    return
}

// Bài 3
const sumUpTo = (number) => {
    let sum = 0
    for (let i=0; i<=number; i++){
        sum += i
    }
    return console.log(sum)
}

// Bài 4
const square = (number) => {
    let result = number*number
    return console.log(result)
}

// Bài 5
const isEven = (number) =>{
    let result = false
    if (number%2==0) {
        result=true
    }
    return console.log(result)
}

// Bài 6
const firstElement = (list) =>{
    return console.log(list[0])
}

// Bài 7 
const sum = (...args) =>{
    let sum = 0 
    for ( let i=0; i<args.length; i++){
        sum += args[i]
    }
    return console.log(sum)
}

// Bài 8
const user = (user) => {
    const {name, age} = user 
    return console.log(`Name: ${name}. Age: ${age}`)
}

// Bài 9 
const people =(list) => {
    let people = ""
    for (let i=0; i<list.length; i++){
        people+=`${list[i].name},`
    }
    return console.log(people)
}

// Bài 10 
const stringLength = (string) =>{
    return console.log(string.length)    
}

// Bài 11 
const toUpperCase = (string) =>{
    return console.log(string.toUpperCase())
}

// Bài 12 
const formatCurrency = (number) => {
    return console.log(`${Number(number).toLocaleString()} VND`)
}

// Bài 13 
const max = (arr) => {
    let max = 0
    for (let i=0; i<arr.length; i++){
        if (arr[i]>max){
            max=arr[i]
        }
    }
    return console.log(max)
}

// Bài 14 
const isPrime = (number) =>{
    let result=true
    for (let i=0; i<number; i++){
        if (number % i == 0 & i!=1){
            result=false
        }
    }
    return console.log(result)
}

// Bài 15 
const repeatString = (string,number) =>{
    let result=""
    for (let i=0; i<number; i++){
        result+=string
    }
    return console.log(result)
}

// Bài 16 
const sumOdd = (arr) =>{
    let sum=0
    for (let i=0; i<arr.length; i++){
        if (arr[i]%2==1){
            sum+=arr[i]
        }
    }
    return console.log(sum)
}

// Bài 17
const sumGreaterThan = (arr,number) =>{
    let sum=0 
    for (let i=0; i<arr.length; i++){
        if (arr[i]>number){
            sum+=arr[i]
        }
    }
    return console.log(sum)
}

// Bài 18
const formatDate = (date) =>{
    let d = new Date(date)
    console.log(d.toLocaleDateString())
}

// Bài 19
const firstThree =(arr) =>{
    let arr1=[]
    for (let i=0; i<3; i++){
        arr1[i]=arr[i]
    }
    return console.log(arr1)
}

// Bài 20
const containsChar = (string,char) =>{
    let result = false
    for (let i=0; i<string.length; i++){
        if (string[i]===char){
            result = true
        }
    }
    return console.log(result)
}

// Bài 21
const mergeArrays= (arr1,arr2) =>{
    let a= arr1.length
    for (let i=0; i<arr2.length; i++){
        arr1[a+i]=arr2[i]
    }
    return console.log(arr1)
}

// Bài 22
const countOccurrences = (arr,number) =>{
    let count=0
    for (let i=0; i<arr.length; i++){
        if (arr[i]==number){
            count+=1
        }
    }
    return console.log(count)
}

// Bài 23 
const filterOdd = (arr) =>{
    let newArray = arr.filter((item) =>{
        return item % 2 == 1
    })
    return console.log(newArray)
}

// Bài 24 
const greaterThan = (arr,number) =>{
    let newArray = arr.filter((item)=>{
        return item >number 
    })
    return console.log(newArray)
}

// Bài 25 
const factorial = (number) =>{
    let fac = 1
    for (let i=1; i<=number;i++){
        fac*=i
    }
    return console.log(fac)
}

// Bài 26
const separateEvenOdd = (arr)=>{
    let arr1 = arr.filter((item)=>{
        return item%2==0
    })
    let arr2= arr.filter((item)=>{
        return item%2==1
    })
    const result = {even:arr1,odd:arr2}
    return console.log(result)
}

// Bài 27
const sortAsc = (arr) =>{
    for (let i=0; i<arr.length; i++){
        for (let y=i+1; y<arr.length; y++){
            if (arr[i]>arr[y]){
                let a=arr[i]
                arr[i]=arr[y]
                arr[y]=a
            }
        }
    }
    return console.log(arr)
}

// Bài 28 
const sumEvenIndex = (arr) =>{
    let sum = 0
    for (let i=0; i<arr.length; i++){
        if (i%2==0){
            sum+=arr[i]
        }
    }
    return console.log(sum)
}

// Bài 29
const multiplyByTwo = (arr) =>{
    let arr1 = arr.map((item)=>{
        return item*2
    })
    return console.log(arr1)
}

// Bài 30 
const arrayToString = (arr) =>{
    let string=""
    for (let i=0;i<arr.length;i++){
        string+=arr[i]
    }
    console.log(string)
}


export{productInfo, greet, sumUpTo, square, isEven, firstElement, sum, user, people, stringLength, toUpperCase, formatCurrency, max, isPrime, repeatString, sumOdd, sumGreaterThan, formatDate, firstThree, containsChar, mergeArrays, countOccurrences, filterOdd, greaterThan, factorial, separateEvenOdd, sortAsc, sumEvenIndex, multiplyByTwo, arrayToString}