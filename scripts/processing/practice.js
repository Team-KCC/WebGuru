function code_write() {
    let cur_code = document.querySelector("textarea");
    write([cur_code.value, 'p']);
}