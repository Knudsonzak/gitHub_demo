for(let i = 50; i >= 1; i--){
    console.log(i);
}

for(let a = 25; a > 1; a--){
    console.log(a);
}

for(let b = 25; b > 1; b--){
    if(b % 2 != 0){
        console.log(b);
    }
}

for(let c = 25; c > 1; c--){
    if(c % 3 == 0){
        console.log(c);
    }
}

for(let d = 50; d >= 1; d--){
    if(d % 5 == 0){
        console.log(d);
    }
}


for (let e = 50; e >= 1; e--) {
  if ((e % 2 === 0 || e % 3 === 0) && e % 6 !== 0) {
    console.log(e);
  }
}
