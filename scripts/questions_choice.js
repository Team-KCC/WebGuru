let questions = localStorage.getItem("questions");
let num_questions = localStorage.getItem("num_questions");
localStorage.removeItem("questions");
localStorage.removeItem("num_questions");
questions = JSON.parse(questions);
num_questions = parseInt(num_questions, 10);

function rand(max) {
    return Math.floor(Math.random() * max) + 1;
}

function get_question_id(total_sum) {
    let cur_num = rand(total_sum);
    for (let i = 0; i < questions.length; i++) {
        if (cur_num > questions[i].weight) {
            cur_num -= questions[i].weight;
        } else {
            return i;
        }
    }
}

function can_next() {
    return new Promise(function(resolve) {
        resolve(true);
    });
}

let total_sum = 0;
for (let i = 0; i < questions.length; i++) {
    total_sum += questions[i].weight;
}


let i_q = 0;
do {
    i_q++;
    let cur_id = get_question_id(total_sum);
    let cur_question = questions[cur_id]
    //тут по шаблону заполняем данные вопроса и меняем weight от конфигураций

} while (i_q < num_questions && await can_next());