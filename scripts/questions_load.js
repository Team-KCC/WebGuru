let ptr_questions = 0;
let ptr_free_response = 0;
let ptr_practice = 0;

let active_type = "variants";
let next_step_resolve = null;

function move_pointer() {
    if (active_type === "variants") {
        ptr_questions++;
    } else if (active_type === "input") {
        ptr_free_response++;
    } else if (active_type === "practice") {
        ptr_practice++;
    }
}

function bind_next_button(cur_type, real_id) {
    let next_btn = document.querySelector(".btn_main");
    if (next_btn) {
        next_btn.addEventListener("click", function() {
            confirm_answer(cur_type, real_id);
            move_pointer();
            if (next_step_resolve) {
                let res = next_step_resolve;
                next_step_resolve = null;
                res(true);
            }
        }, { once: true });
    }
}

async function render_question_page(cur_question, cur_type, cur_id, variants, is_last) {
    let cur_page;
    let cur_question_css = document.querySelector("#question_css");

    if (cur_type === "variants") {
        cur_page = await fetch("test%20page/index4.html");
        cur_question_css.href = "test%20page/style4.css";
    } else if (cur_type === "input") {
        cur_page = await fetch("free%20response%20page/index3.html");
        cur_question_css.href = "free%20response%20page/style3.css";
    } else if (cur_type === "practice") {
        cur_page = await fetch("practice%20page/index5.html");
        cur_question_css.href = "practice%20page/style5.css";
    }

    let cur_page_html = await cur_page.text();
    let parser = new DOMParser();
    let doc = parser.parseFromString(cur_page_html, "text/html");
    document.body.innerHTML = doc.body.innerHTML;

    let real_id = cur_question.id;
    if (real_id === undefined) {
        real_id = cur_id;
    }
    bind_next_button(cur_type, real_id);

    if (is_last) {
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
        let cur_variants_list = Array();
        for (let j = 0; j < variants.length; j++) {
            if (variants[j].id === real_id) {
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
}

document.body.addEventListener("click", function(event) {
    let back_btn = event.target.closest(".shooter_back");
    if (back_btn) {
        write("end");
        return;
    }

    let link_test = event.target.closest("#test");
    if (link_test) {
        event.preventDefault();
        if (ptr_questions < questions.length) {
            cur_ans = Array(0, 0, 0, 0);
            active_type = "variants";
            void return_to_current_page();
        }
    }

    let link_free = event.target.closest("#free_answer");
    if (link_free) {
        event.preventDefault();
        if (ptr_free_response < free_response.length) {
            cur_ans = Array(0, 0, 0, 0);
            active_type = "input";
            void return_to_current_page();
        }
    }

    let link_practis = event.target.closest("#practis");
    if (link_practis) {
        event.preventDefault();
        if (ptr_practice < practice.length) {
            cur_ans = Array(0, 0, 0, 0);
            active_type = "practice";
            void return_to_current_page();
        }
    }
});
