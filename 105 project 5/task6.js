function arrayConcat(arr1, arr2) {
    let result = [];
    
    for (let i = 0; i < arr1.length; i++) {
        result[result.length] = arr1[i];
    }
    
    for (let i = 0; i < arr2.length; i++) {
        result[result.length] = arr2[i];
    }
    
    return result;
}

let array1 = [1, 2, 3];
let array2 = [4, 5, 6];
console.log("Array 1:", array1);
console.log("Array 2:", array2);
console.log("Concatenated:", arrayConcat(array1, array2));
