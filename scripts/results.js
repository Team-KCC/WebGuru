async function get_results() {
    let course = localStorage.getItem("current_course");
    if (!course) {
        course = "web";
    }

    let user_answers = localStorage.getItem("received_answers");
    let correctly_questions_answers = localStorage.getItem("questions_answers");
    let correctly_practice_answers = localStorage.getItem("practice_answers");

    let solved_questions = localStorage.getItem("solved_questions_" + course);
    let solved_practice = localStorage.getItem("solved_practice_" + course);

    if (user_answers) {
        user_answers = JSON.parse(user_answers);
    } else {
        user_answers = Array();
    }

    if (correctly_questions_answers) {
        correctly_questions_answers = JSON.parse(correctly_questions_answers);
    } else {
        correctly_questions_answers = Array();
    }

    if (correctly_practice_answers) {
        correctly_practice_answers = JSON.parse(correctly_practice_answers);
    } else {
        correctly_practice_answers = Array();
    }

    if (solved_questions) {
        solved_questions = JSON.parse(solved_questions);
    } else {
        solved_questions = Array();
    }

    if (solved_practice) {
        solved_practice = JSON.parse(solved_practice);
    } else {
        solved_practice = Array();
    }

    function normalize_code(string) {
        let result = "";
        for (let i = 0; i < string.length; i++) {
            let ch = string[i];
            if (ch === ' ' || ch === '\n' || ch === '\r' || ch === '\t') {
                continue;
            }
            if (ch === '"') {
                result += "'";
            } else {
                result += ch;
            }
        }
        return result.toLowerCase();
    }

    function add_unique_id(arr, id) {
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] === id) {
                return;
            }
        }
        arr.push(id);
    }

    for (let i = 0; i < user_answers.length; i++) {
        let cur_answer = user_answers[i][0];
        let cur_id = user_answers[i][1];
        let cur_type = user_answers[i][2];

        if (cur_type === "practice") {
            let right_practice_obj = null;
            for (let j = 0; j < correctly_practice_answers.length; j++) {
                if (correctly_practice_answers[j].id === cur_id) {
                    right_practice_obj = correctly_practice_answers[j];
                    break;
                }
            }

            if (right_practice_obj) {
                let clean_user = normalize_code(cur_answer);
                let clean_right = normalize_code(right_practice_obj.answer);
                if (clean_user === clean_right) {
                    add_unique_id(solved_practice, cur_id);
                }
            }
        } else {
            let right_obj = null;
            for (let j = 0; j < correctly_questions_answers.length; j++) {
                if (correctly_questions_answers[j].id === cur_id) {
                    right_obj = correctly_questions_answers[j];
                    break;
                }
            }

            if (right_obj) {
                if (typeof cur_answer === "string") {
                    cur_answer = cur_answer.trim().toLowerCase().replaceAll('\n', '');
                    if (right_obj.answers) {
                        for (let j = 0; j < right_obj.answers.length; j++) {
                            if (cur_answer === right_obj.answers[j].toLowerCase()) {
                                add_unique_id(solved_questions, cur_id);
                                break;
                            }
                        }
                    }
                } else if (Array.isArray(cur_answer) && right_obj.answer) {
                    let is_equal = true;
                    for (let j = 0; j < cur_answer.length; j++) {
                        if (cur_answer[j] !== right_obj.answer[j]) {
                            is_equal = false;
                            break;
                        }
                    }
                    if (is_equal) {
                        add_unique_id(solved_questions, cur_id);
                    }
                }
            }
        }
    }

    localStorage.setItem("solved_questions_" + course, JSON.stringify(solved_questions));
    localStorage.setItem("solved_practice_" + course, JSON.stringify(solved_practice));
    localStorage.removeItem("received_answers");

    let total_q = parseInt(localStorage.getItem("total_q_" + course), 10);
    let total_p = parseInt(localStorage.getItem("total_p_" + course), 10);

    let questions_percent = 0;
    if (total_q > 0) {
        questions_percent = Math.round((solved_questions.length / total_q) * 100);
    }

    let practice_percent = 100;
    if (total_p > 0) {
        practice_percent = Math.round((solved_practice.length / total_p) * 100);
    }

    let total_solved = solved_questions.length + solved_practice.length;
    let total_all = total_q + total_p;
    let total_percent = 0;
    if (total_all > 0) {
        total_percent = Math.round((total_solved / total_all) * 100);
    }

    let cur_question_percent = document.querySelector("#stat-test");
    cur_question_percent.textContent = String(questions_percent) + cur_question_percent.textContent;
    let cur_practice_percent = document.querySelector("#stat-practice");
    cur_practice_percent.textContent = String(practice_percent) + cur_practice_percent.textContent;
    let cur_total_percent = document.querySelector("#donut-num");
    cur_total_percent.textContent = String(total_percent) + "%";

    let donut = document.querySelector("#donut");
    donut.style.background = `conic-gradient(#A8D6F0 0% ${100 - total_percent}%, #4188C8 ${100 - total_percent}% 100%)`;
}

document.body.addEventListener("click", function(event) {
    let link_test = event.target.closest("#test");
    if (link_test) {
        event.preventDefault();
        localStorage.setItem("start_type", "variants");
        window.location.href = "../trainer/index6.html";
        return;
    }

    let link_free = event.target.closest("#free_answer");
    if (link_free) {
        event.preventDefault();
        localStorage.setItem("start_type", "input");
        window.location.href = "../trainer/index6.html";
        return;
    }

    let link_practis = event.target.closest("#practis");
    if (link_practis) {
        event.preventDefault();
        localStorage.setItem("start_type", "practice");
        window.location.href = "../trainer/index6.html";
        return;
    }
});

void get_results();
