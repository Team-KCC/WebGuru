let questions = Array();
let free_response = Array();
let practice = Array();
let variants = Array();

let num_questions = 0;
let num_practice = 0;
let i_q = 0;

async function return_to_current_page() {
    let cur_question;
    let cur_id;
    if (active_type === "variants") {
        cur_id = ptr_questions;
        cur_question = questions[cur_id];
    } else if (active_type === "input") {
        cur_id = ptr_free_response;
        cur_question = free_response[cur_id];
    } else if (active_type === "practice") {
        cur_id = ptr_practice;
        cur_question = practice[cur_id];
    }
    let is_last = (i_q === num_questions + num_practice);
    await render_question_page(cur_question, active_type, cur_id, variants, is_last);
}

async function start_quiz() {
    let course = localStorage.getItem("current_course");
    if (!course) {
        course = "web";
    }

    let saved_start_type = localStorage.getItem("start_type");
    if (saved_start_type) {
        active_type = saved_start_type;
        localStorage.removeItem("start_type");
    }

    num_questions = localStorage.getItem("num_questions");
    num_practice = localStorage.getItem("num_practice");
    let raw_variants = localStorage.getItem("variants");
    let raw_questions = localStorage.getItem("questions");
    let raw_practice = localStorage.getItem("practice");

    let solved_questions = localStorage.getItem("solved_questions_" + course);
    let solved_practice = localStorage.getItem("solved_practice_" + course);

    num_questions = parseInt(num_questions, 10);
    num_practice = parseInt(num_practice, 10);
    variants = JSON.parse(raw_variants);
    raw_questions = JSON.parse(raw_questions);
    let parsed_practice = JSON.parse(raw_practice);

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

    function is_solved(arr, id) {
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] === id) {
                return true;
            }
        }
        return false;
    }

    function rand(max) {
        return Math.floor(Math.random() * max) + 1;
    }

    function get_weighted_id(arr, sum) {
        let cur_num = rand(sum);
        for (let i = 0; i < arr.length; i++) {
            if (cur_num > arr[i].weight) {
                cur_num -= arr[i].weight;
            } else {
                return i;
            }
        }
    }

    let pool_variants = Array();
    let pool_input = Array();

    for (let i = 0; i < raw_questions.length; i++) {
        if (is_solved(solved_questions, raw_questions[i].id)) {
            let new_weight = Math.floor(raw_questions[i].weight / 3);
            if (new_weight < 1) {
                new_weight = 1;
            }
            raw_questions[i].weight = new_weight;
        }

        if (raw_questions[i].type === "variants") {
            pool_variants.push(raw_questions[i]);
        } else if (raw_questions[i].type === "input") {
            pool_input.push(raw_questions[i]);
        }
    }

    let sum_variants = 0;
    for (let i = 0; i < pool_variants.length; i++) {
        sum_variants += pool_variants[i].weight;
    }

    let sum_input = 0;
    for (let i = 0; i < pool_input.length; i++) {
        sum_input += pool_input[i].weight;
    }

    for (let k = 0; k < num_questions; k++) {
        let total_both = sum_variants + sum_input;
        let pick = rand(total_both);
        if (pick <= sum_variants && sum_variants > 0) {
            let idx = get_weighted_id(pool_variants, sum_variants);
            questions.push(pool_variants[idx]);
            sum_variants -= pool_variants[idx].weight;
            pool_variants[idx].weight = 0;
        } else if (sum_input > 0) {
            let idx = get_weighted_id(pool_input, sum_input);
            free_response.push(pool_input[idx]);
            sum_input -= pool_input[idx].weight;
            pool_input[idx].weight = 0;
        }
    }

    if (num_practice && parsed_practice) {
        let sum_practice = 0;
        for (let i = 0; i < parsed_practice.length; i++) {
            if (parsed_practice[i].weight === undefined) {
                parsed_practice[i].weight = 10;
            }
            if (is_solved(solved_practice, parsed_practice[i].id)) {
                let new_weight = Math.floor(parsed_practice[i].weight / 3);
                if (new_weight < 1) {
                    new_weight = 1;
                }
                parsed_practice[i].weight = new_weight;
            }
            sum_practice += parsed_practice[i].weight;
        }

        for (let k = 0; k < num_practice; k++) {
            if (sum_practice > 0) {
                let idx = get_weighted_id(parsed_practice, sum_practice);
                practice.push(parsed_practice[idx]);
                sum_practice -= parsed_practice[idx].weight;
                parsed_practice[idx].weight = 0;
            }
        }
    }

    async function can_next() {
        return new Promise(function(resolve) {
            next_step_resolve = resolve;
        });
    }

    i_q = 0;
    do {
        i_q++;
        let cur_question;
        let cur_id;
        let cur_type;

        if (active_type === "variants" && ptr_questions < questions.length) {
            cur_type = "variants";
            cur_id = ptr_questions;
            cur_question = questions[cur_id];
        } else if (active_type === "input" && ptr_free_response < free_response.length) {
            cur_type = "input";
            cur_id = ptr_free_response;
            cur_question = free_response[cur_id];
        } else if (active_type === "practice" && ptr_practice < practice.length) {
            cur_type = "practice";
            cur_id = ptr_practice;
            cur_question = practice[cur_id];
        } else if (ptr_questions < questions.length) {
            cur_type = "variants";
            cur_id = ptr_questions;
            cur_question = questions[cur_id];
        } else if (ptr_free_response < free_response.length) {
            cur_type = "input";
            cur_id = ptr_free_response;
            cur_question = free_response[cur_id];
        } else if (ptr_practice < practice.length) {
            cur_type = "practice";
            cur_id = ptr_practice;
            cur_question = practice[cur_id];
        }

        active_type = cur_type;
        let is_last = (i_q === num_questions + num_practice);
        await render_question_page(cur_question, cur_type, cur_id, variants, is_last);

    } while (await can_next() && i_q < num_questions + num_practice);

    write("end");
    window.location.href = "../result%20page/index2.html";
}

void start_quiz();
