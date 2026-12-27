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

    let parsed_q = JSON.parse(questions_json);
    let parsed_p = JSON.parse(practice_json);
    let count_q = 0;
    let count_p = 0;
    if (parsed_q) {
        count_q = parsed_q.length;
    }
    if (parsed_p) {
        count_p = parsed_p.length;
    }

    localStorage.setItem("current_course", category);
    localStorage.setItem("total_" + category, String(count_q + count_p));
    localStorage.setItem("total_q_" + category, String(count_q));
    localStorage.setItem("total_p_" + category, String(count_p));

    localStorage.setItem("num_questions", String(num_questions));
    localStorage.setItem("num_practice", String(num_practice));
    localStorage.setItem("questions", questions_json);
    localStorage.setItem("practice", practice_json);
    localStorage.setItem("variants", variants_json);
    localStorage.setItem("questions_answers", questions_answers_json);
    localStorage.setItem("practice_answers", practice_answers_json);

    window.location.href = "../result%20page/index2.html";
}

function update_progress_bars() {
    let courses = Array("web", "frontend", "backend");
    let cards = document.querySelectorAll(".card");

    for (let i = 0; i < courses.length; i++) {
        if (!cards[i]) {
            continue;
        }
        let course = courses[i];
        let total = parseInt(localStorage.getItem("total_" + course), 10);
        let solved_q = JSON.parse(localStorage.getItem("solved_questions_" + course));
        let solved_p = JSON.parse(localStorage.getItem("solved_practice_" + course));

        let solved_count = 0;
        if (solved_q) {
            solved_count += solved_q.length;
        }
        if (solved_p) {
            solved_count += solved_p.length;
        }

        let percent = 0;
        if (total > 0) {
            percent = Math.round((solved_count / total) * 100);
        }
        if (percent > 100) {
            percent = 100;
        }

        let text_el = cards[i].querySelector(".progress_text");
        let fill_el = cards[i].querySelector(".progress_fill");

        if (text_el) {
            text_el.textContent = String(percent) + "%";
        }
        if (fill_el) {
            fill_el.style.width = String(percent) + "%";
        }
    }
}

update_progress_bars();
