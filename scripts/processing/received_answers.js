let saved_raw = localStorage.getItem("received_answers");
let received_answers = Array();
if (saved_raw) {
    received_answers = JSON.parse(saved_raw);
}

function write(answer) {
    if (answer === "end") {
        localStorage.setItem("received_answers", JSON.stringify(received_answers));
        return;
    }
    received_answers.push(answer);
    localStorage.setItem("received_answers", JSON.stringify(received_answers));
}
