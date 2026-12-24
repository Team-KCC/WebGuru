async function start_quiz() {
    console.log("Я ЗАПУСТИЛСЯ")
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
    let cur_type;
    async function can_next() {
        return new Promise(function(resolve) {
            let next_btn = document.querySelector(".btn_main");
            next_btn.addEventListener("click", function() {
                confirm_answer(cur_type);
                resolve(true);
            }, { once: true });
        });
    }
    let total_sum = 0;
    for (let i = 0; i < questions.length; i++) {
        total_sum += questions[i].weight;
    }

    let answers = [];
    let i_q = 0;
    do {
        i_q++;
        let cur_id = get_question_id(total_sum);
        let cur_question = questions[cur_id]
        cur_type = cur_question.type;
        total_sum -= cur_question.weight;
        cur_question.weight = 0;
        let cur_page;
        let cur_question_css = document.querySelector("#question_css");
        if (cur_type === "variants") {
            cur_page = await fetch("../variants_test/index4.html");
            cur_question_css.href = "../variants_test/style4.css"
        } else if (cur_type === "input") {
            cur_page = await fetch("../variants_test/index4.html");
            cur_question_css.href = "../variants_test/style4.css"
        } else if (cur_type === "practice") {
            cur_page = await fetch("../practice/index3.html");
            cur_question_css.href = "../practice/style3.css"
        }

        let cur_page_html = await cur_page.text();
        let parser = new DOMParser();
        let doc = parser.parseFromString(cur_page_html, "text/html");
        document.body.innerHTML = doc.body.innerHTML;
        if (i_q === 15) {
            let cur_question_main_btn = document.querySelector(".btn_main");
            cur_question_main_btn.textContent = "Завершить тест";
        }
        let cur_question_topic = document.querySelector(".topic");
        let cur_question_content = document.querySelector(".question");
        cur_question_topic.textContent = cur_question.topic;
        cur_question_content.textContent = cur_question.content;

        window.scrollTo(0, 0);
    } while (await can_next() && i_q < num_questions);
    write("end");
    console.log("Я выполнился");
}

void start_quiz();
