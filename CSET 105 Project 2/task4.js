for(let i = 1; i <= 50; i++){
    console.log(i);
}

for(let a = 1; a < 25; a++){
    console.log(a);
}

for(let b = 1; b < 25; b++){
    if(b % 2 != 0){
        console.log(b);
    }
}

for(let c = 1; c < 25; c++){
    if(c % 3 == 0){
        console.log(c);
    }
}

for(let d = 1; d <= 50; d++){
    if(d % 5 == 0){
        console.log(d);
    }
}


for (let e = 1; e <= 50; e++) {
  if ((e % 2 === 0 || e % 3 === 0) && e % 6 !== 0) {
    console.log(e);
  }
}
