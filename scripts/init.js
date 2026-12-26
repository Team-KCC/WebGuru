async function init(category) {
    let num_questions, num_practice;
    let questions_json, practice_json;
    let variants_json;
    let questions_answers_json, practice_answers_json;
    if (category === "web") {
        num_questions = 15;
        num_practice = 0;
        questions_json = await (await fetch("../../scripts/data/web/questions.json")).text();
        practice_json = await (await fetch("../../scripts/data/web/practice.json")).text();
        variants_json = await (await fetch("../../scripts/data/web/variants.json")).text();
        questions_answers_json = await (await fetch("../../scripts/data/web/questions_answers.json")).text();
        practice_answers_json = await (await fetch("../../scripts/data/web/practice_answers.json")).text();
    } else if (category === "frontend") {
        num_questions = 14;
        num_practice = 1;
        questions_json = await (await fetch("../../scripts/data/frontend/questions.json")).text();
        practice_json = await (await fetch("../../scripts/data/frontend/practice.json")).text();
        variants_json = await (await fetch("../../scripts/data/frontend/variants.json")).text();
        questions_answers_json = await (await fetch("../../scripts/data/frontend/questions_answers.json")).text();
        practice_answers_json = await (await fetch("../../scripts/data/frontend/practice_answers.json")).text();
    } else if (category === "backend") {
        num_questions = 14;
        num_practice = 1;
        questions_json = await (await fetch("../../scripts/data/backend/questions.json")).text();
        practice_json = await (await fetch("../../scripts/data/backend/practice.json")).text();
        variants_json = await (await fetch("../../scripts/data/backend/variants.json")).text();
        questions_answers_json = await (await fetch("../../scripts/data/backend/questions_answers.json")).text();
        practice_answers_json = await (await fetch("../../scripts/data/backend/practice_answers.json")).text();
    }
    console.log(num_questions);
    localStorage.setItem("num_questions", String(num_questions));
    localStorage.setItem("num_practice", String(num_practice));
    localStorage.setItem("questions", questions_json);
    localStorage.setItem("practice", practice_json);
    localStorage.setItem("variants", variants_json);
    localStorage.setItem("questions_answers", questions_answers_json);
    localStorage.setItem("practice_answers", practice_answers_json);

    window.location.href = "../trainer/index6.html";
}
