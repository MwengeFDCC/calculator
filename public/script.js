async function calculate() {

    const number1 = document.getElementById("number1").value;
    const number2 = document.getElementById("number2").value;
    const operation = document.getElementById("operation").value;

    const response = await fetch("/calculate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            number1,
            number2,
            operation
        })
    });

    const data = await response.json();

    if (data.error) {
        document.getElementById("result").innerHTML =
            data.error;
    }
    else {
        document.getElementById("result").innerHTML =
            "Result = " + data.result;
    }
}