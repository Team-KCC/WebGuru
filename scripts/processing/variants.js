let cur_ans = Array(0, 0, 0, 0);
function select_variant(num, mode = "base", id = -1) {
    if (mode === "write") {
        if (cur_ans !== undefined) {
            write(Array(cur_ans, id, "variants"));
        }
        cur_ans = Array(0, 0, 0, 0);
        return;
    }
    if (cur_ans === undefined) {
        return;
    }
    let all_buttons = document.querySelectorAll("[data-index]");
    cur_ans[num] = 1 - cur_ans[num];
    if (cur_ans[num]) {
        all_buttons[num].style.backgroundColor = "#F07878";
    } else {
        all_buttons[num].style.backgroundColor = "#FFFFFF";
    }
    for (let i = 0; i < 4; i++) {
        if (cur_ans[i] === 1 && i !== num) {
            all_buttons[i].style.backgroundColor = "#FFFFFF";
            cur_ans[i] = 0;
        }
    }
}
