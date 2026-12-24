async function init(category) {
    let json;
    let num_questions = 0;
    if (category === "web") {
        num_questions = 15;
        json = await (await fetch("../scripts/data/web/questions.json")).text();
    } else if (category === "frontend") {
        num_questions = -1;
        json = await (await fetch("../scripts/data/frontend/questions.json")).text();
    } else if (category === "backend") {
        num_questions = -1;
        json = await (await fetch("../scripts/data/backend/questions.json")).text();
    }
    console.log(num_questions);
    localStorage.setItem("questions", json);
    localStorage.setItem("num_questions", String(num_questions));
    window.location.href = "../trainers/trainer/question.html";
}
