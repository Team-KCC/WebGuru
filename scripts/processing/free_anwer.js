function input_write(id) {
    let cur_code = document.querySelector("input");
    write([cur_code.value, id, "input"]);
}
