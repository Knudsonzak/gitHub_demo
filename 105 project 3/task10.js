function countChar(str, char) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            count++;
        }
    }
    return count;
}

function countBs(str) {
    return countChar(str, 'B');
}

console.log(countBs("Big Blue Balloons")); 
console.log(countChar("hippopotamus", "p"));
