alert("Bousher Adi.");

let foo = 0;
let bar = 0;

    foo = 0;
    bar = 0;

    let result = foo / bar;

    if (isNaN(result) || !isFinite(result)) {
        alert("You cant divide us!");
    } else {
        console.log(result);
        document.getElementById("result").innerHTML = "Result: " + result;
    }
