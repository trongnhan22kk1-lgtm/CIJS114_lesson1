// Bài 1
const sumArray = (arr) =>{
    return arr.reduce((sum,curr)=>{
        return sum+curr
    })
}

// Bài 2
const countOccurrences= (arr,value) =>{
    const filtered = arr.filter(item=>item===value)
    return console.log(filtered.length)
}

// Bài 3
const removeDuplicates=(arr)=>{
    // const uniqueArr = []
    // const newArr = arr.filter(item=>{
    //     if (!uniqueArr.includes(item)){
    //         uniqueArr.push(item)
    //         return item
    //     }
    // })
    // console.log(newArr)

    return result = Array.from([...new Set(arr)])
}

// Bài 4 
const flattenArray = (arr) =>{
    let result = []
    for (let i=0; i<arr.length; i++){
        result.push(...arr[i])

    }
    return console.log(result)
}

// Bài 5 
const  isSymmetric = (arr) => {
    let result = true
    for (let i=0; i<arr.length; i++){
        if (arr[i]!==arr[arr.length-1-i]){
            result = false 
        }
    }
    return console.log(result)
}

// Bài 6 
const findSecondLargest = (arr) =>{
    let max = arr[0]
    let secondMax = 0
    for (let i=0; i<arr.length; i++){
        if (arr[i]>max){
            secondMax=max
            max=arr[i]
        }
    }
    return console.log(secondMax)
}

// Bài 7 
const  sortProductsByPrice = (products) =>{
    for (let i=0; i<products.length; i++){
        for (let z=i+1; z<products.length; z++){
            let a = products[i]
            if (products[i].price>products[z].price){
                products[i]=products[z]
                products[z]=a
            }
        }
    }
    return console.log(products)
}

// Bài 8 
const findMostExpensiveProduct = (products) =>{
    let max = products[0]
    for (let i=0; i<products.length; i++){
        if (products[i].price>max.price){
            max=products[i]
        }
    }
    return console.log(max)
}

// Bài 9 
const  groupByType = (arr) =>{
    const result = {};

    arr.forEach(item => {
        if (!result[item.type]) {
            result[item.type] = [];
        }

        result[item.type].push(item.name);
    });

    return console.log(result)
}

// Bài 10 
const isSubset = (arr1,arr2) =>{
    let result=true
    for (let i=0; i<arr2.length; i++){
        let sub = arr1.find((item)=>{
            if (item == arr2.i){
                return item
            }
        })
        if (sub=undefined){
            result=false
        }
    }
    return console.log(result)
}

// Bài 11 
const findMaxKey = (obj) =>{
    let max=0
    let result=""
    for (let key in obj){
        if (obj[key]>max){
            max=obj[key]
            result = key
        }
    }
    return console.log(result)
}

// Bài 12 
const mergeObjectsSumValues = (obj1, obj2) =>{
    const result = { ...obj1 };

    for (const key in obj2) {
        if (result[key] !== undefined) {
            result[key] += obj2[key];
        } 
        else {
            result[key] = obj2[key];
        }
    }

    return console.log(result)
}

// Bài 13 
const countElements = (arr) =>{
    const result ={}
     arr.forEach(element => {
        if (result[element]) {
            result[element]++;
        } else {
            result[element] = 1;
        }
    });

    return console.log(result)
}

// Bài 14 
const cleanObject = (obj) =>{
    for(let key in obj){
        if (obj[key]==null || obj[key] == undefined){
            delete obj[key]
        }
    }
    return console.log(obj)
}

// Bài 15 
const  hasDuplicate = (arr) =>{
    let result = false
    for (let i=0; i<arr.length; i++){
        for(let a=i+1; a<arr.length; a++)
            if (arr[i]==arr[a]){
                result = true
            }
    }
    console.log(result)
}

// Bài 16 
const sumByGroup = (arr) =>{
    const result = {}
     arr.forEach(item => {
        const group = item[key];

        if (result[group]) {
            result[group] += item.price;
        } else {
            result[group] = item.price;
        }
    });

    return console.log(result)
}

// Bài 17 
const uniqueValues = (arr1, arr2) =>{
    const result = [...arr1]
    for (let i = 0; i<arr2.length; i++){
        if(result.includes(arr2[i])){
            continue
        }
        else{
            result.push(arr2[i])
        }
    }
    return console.log(result)
}

// Bài 18 
const isPermutation = (arr1, arr2) =>{
    let result=true
    for (let i=0; i<arr1.length; i++){
        if (arr1[i]!==arr2[arr2.length-1-i]){
            result=false
        }
    }
    console.log(result)
}

// Bài 19
const findLongestString = (arr) =>{
    let max = 0
    let result = ""
    for (let i=0; i<arr.length; i++){
        if (arr[i].length>max){
            max = arr[i].length
            result = arr[i]
        }
    }
    return console.log(result)
}

// Bài 20 
const intersection = (arr1, arr2) =>{
    let result=[]
    for (let i=0; i<arr1.length;i++){
        for (let a=0; a<arr2.length; a++){
            if (arr1[i]==arr2[a]){
                result.push(arr1[i])
            }
        }
    }
    return console.log(result)
}

// Bài 21 
const filterByMinValue = (arr, minValue) =>{
    const result = arr.filter((item)=>{
        if (item>minValue){
            return item
        }
    })
    return console.log(result)
}

// Bài 22 
const findLongestValue = (obj) =>{
    let max = 0
    let result = ""
    for (let key in obj){
        if (obj[key].length>max){
            max=obj[key].length
            result = obj[key]
        }
    }
    return console.log(result)
}

// Bài 23 
const groupByFirstLetter = (arr) => {
    const result ={}
    arr.forEach(item => {
        const firstLetter = item[0];

        if (!result[firstLetter]) {
            result[firstLetter] = [];
        }

        result[firstLetter].push(item);
    });

    return console.log(result)
}

// Bài 24 
const getAdults = (people) =>{
    const result = people.filter((item)=>{
        if (item.age>=18){
            return item
        }
    })
    return console.log(result)
}

// Bài 25 
const convertToArray = (obj) =>{
    const result = []
    for (let key in obj){
        result.push([key,obj[key]])
    }
    console.log(result)
}

// Bài 26 
const sortStringsByLength = (arr) =>{
    for (let i=0; i<arr.length; i++){
        for (let a=i+1;a<arr.length;a++){
            let temp=arr[i]
            if (arr[i].length>arr[a].length){
                arr[i]=arr[a]
                arr[a]=temp
            }
        }
    }
    return console.log(arr)
}

// Bài 27
const sumByKey = (arr, key) => {
    let result = 0 
    arr.forEach((item)=>{
        result+=item[key]
    })
    return console.log(result)
}

// Bài 28 
const countWords = (str) =>{
    const words = str.trim().split(/\s+/);
    return console.log(words.length)
}

// Bài 29 
const findMinKey = (obj) =>{
    let minKey = null;
    let minValue = Infinity;

    for (const key in obj) {
        if (obj[key] < minValue) {
            minValue = obj[key];
            minKey = key;
        }
    }

    return console.log(minKey)
}
