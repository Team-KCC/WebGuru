let received_answers = [];
function write(answer) {
    if (answer === "end") {
        localStorage.setItem("received_answers", JSON.stringify(received_answers));
        return;
    }
    received_answers.push(answer);
    console.log(received_answers);
}