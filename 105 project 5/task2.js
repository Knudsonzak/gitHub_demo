function loop(value, test, update, body) {
    while (test(value)) {
        body(value);
        value = update(value);
    }
}

loop(
    0,
    n => n < 5,
    n => n + 1,
    n => console.log(n)
);