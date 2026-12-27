function confirm_answer(type, id) {
    if (type === "variants") {
        select_variant(-1, "write", id);
    } else if (type === "input") {
        input_write(id);
    } else if (type === "practice") {
        code_write(id);
    }
}
