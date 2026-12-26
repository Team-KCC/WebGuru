async function start_quiz() {
    console.log("Я ЗАПУСТИЛСЯ")
    let num_questions = localStorage.getItem("num_questions");
    let num_practice = localStorage.getItem("num_practice");
    let variants = localStorage.getItem("variants");
    let questions = localStorage.getItem("questions");
    let practice = localStorage.getItem("practice");
    localStorage.removeItem("variants");
    localStorage.removeItem("questions");
    localStorage.removeItem("practice");
    num_questions = parseInt(num_questions, 10);
    num_practice = parseInt(num_practice, 10);
    variants = JSON.parse(variants);
    questions = JSON.parse(questions);
    practice = JSON.parse(practice);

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
    let cur_id;
    let cur_type;

    async function can_next() {
        return new Promise(function(resolve) {
            let next_btn = document.querySelector(".btn_main");
            next_btn.addEventListener("click", function() {
                confirm_answer(cur_type, cur_id);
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
        let cur_question;
        if (i_q === num_questions + num_practice && num_practice) {
            cur_id = rand(practice.length) - 1;
            cur_question = practice[cur_id];
            cur_type = "practice";
        } else {
            cur_id = get_question_id(total_sum);
            cur_question = questions[cur_id]
            cur_type = cur_question.type;
            total_sum -= cur_question.weight;
            cur_question.weight = 0;
        }
        let cur_page;
        let cur_question_css = document.querySelector("#question_css");
        if (cur_type === "variants") {
            cur_page = await fetch("test_page/index4.html");
            cur_question_css.href = "test_page/style4.css"
        } else if (cur_type === "input") {
            cur_page = await fetch("free_response_page/index3.html");
            cur_question_css.href = "free_response_page/style3.css"
        } else if (cur_type === "practice") {
            cur_page = await fetch("practice_page/index5.html");
            cur_question_css.href = "practice_page/style5.css"
        }

        let cur_page_html = await cur_page.text();
        let parser = new DOMParser();
        let doc = parser.parseFromString(cur_page_html, "text/html");
        document.body.innerHTML = doc.body.innerHTML;
        if (i_q === num_questions + num_practice) {
            let cur_question_main_btn = document.querySelector(".btn_main");
            cur_question_main_btn.textContent = "Завершить тест";
        }
        let cur_question_topic = document.querySelector("#topic");
        let cur_question_content = document.querySelector("#question");
        if (cur_question_topic) {
            cur_question_topic.textContent = cur_question.topic;
        }
        cur_question_content.textContent = cur_question.content;
        if (cur_type === "variants") {
            let cur_variants_list = [];
            for (let j = 0; j < variants.length; j++) {
                if (variants[j].id === cur_id) {
                    cur_variants_list = variants[j].variants;
                    break;
                }
            }
            for (let i = 0; i < 4; i++) {
                let cur_variant = document.querySelector(".question_text" + String(i));
                cur_variant.textContent = cur_variants_list[i];
            }
        }

        window.scrollTo(0, 0);
    } while (await can_next() && i_q < num_questions + num_practice);

    write("end");
    console.log("Я выполнился");
    window.location.href = "../result_page/index2.html";
}

void start_quiz();
