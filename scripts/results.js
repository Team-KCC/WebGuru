async function get_results() {
    let num_questions = localStorage.getItem("num_questions");
    let num_practice = localStorage.getItem("num_practice");
    let user_answers = localStorage.getItem("received_answers");
    let correctly_questions_answers = localStorage.getItem("questions_answers");
    let correctly_practice_answers = localStorage.getItem("practice_answers");
    num_questions = parseInt(num_questions, 10);
    num_practice = parseInt(num_practice, 10);
    user_answers = JSON.parse(user_answers);
    correctly_questions_answers = JSON.parse(correctly_questions_answers);
    correctly_practice_answers = JSON.parse(correctly_practice_answers);

    function delete_all_spaces(string) {
        let result = "";
        for (let i = 0; i < string.length; i++) {
            if (string[i] !== ' ') {
                result += string[i];
            }
        }
        return result;
    }

    let num_correctly_questions = 0;
    let num_correctly_practice = 0;

    for (let i = 0; i < num_questions; i++) {
        let cur_id = user_answers[i][1];
        let cur_answer = user_answers[i][0];
        let right_obj = null;
        for (let k = 0; k < correctly_questions_answers.length; k++) {
            if (correctly_questions_answers[k].id === cur_id) {
                right_obj = correctly_questions_answers[k];
                break;
            }
        }

        if (right_obj) {
            if (typeof cur_answer === "string") {
                cur_answer = cur_answer.trim().toLowerCase();
                cur_answer = cur_answer.replaceAll('\n', '');
                if (right_obj.answers) {
                    for (let j = 0; j < right_obj.answers.length; j++) {
                        if (cur_answer === right_obj.answers[j].toLowerCase()) {
                            num_correctly_questions++;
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
                    num_correctly_questions++;
                }
            }
        }
    }

    for (let i = 0; i < num_practice; i++) {
        let cur_id = user_answers[i + num_questions][1];
        let cur_answer = user_answers[i + num_questions][0];
        cur_answer = delete_all_spaces(cur_answer);
        console.log(cur_answer);
        if (cur_answer === correctly_practice_answers[cur_id].answer) {
            console.log("да")
            num_correctly_practice++;
        }
    }

    let questions_percent = Math.round((num_correctly_questions / num_questions) * 100);
    let practice_percent = 100;
    if (num_practice) {
        practice_percent = Math.round((num_correctly_practice / num_practice) * 100);
    }
    let total_correctly = num_correctly_questions + num_correctly_practice;
    let total_percent = Math.round((total_correctly / (num_questions + num_practice)) * 100);

    let cur_question_percent = document.querySelector("#stat-test");
    cur_question_percent.textContent = String(questions_percent) + cur_question_percent.textContent;
    let cur_practice_percent = document.querySelector("#stat-practice");
    cur_practice_percent.textContent = String(practice_percent) + cur_practice_percent.textContent;
    let cur_total_percent = document.querySelector("#donut-num");
    cur_total_percent.textContent = String(total_percent) + "%";

    let donut = document.querySelector("#donut");
    donut.style.background = `conic-gradient(#A8D6F0 0% ${100 - total_percent}%, #4188C8 ${100 - total_percent}% 100%)`;
}

void get_results();
