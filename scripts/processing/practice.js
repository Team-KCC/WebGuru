function code_write(id) {
    let cur_code = document.querySelector("textarea");
    write(Array(cur_code.value, id, "practice"));
}
