function confirm_answer(type) {
    if (type === "variants") {
        select_variant(-1, "write");
    } else if (type === "input") {
        input_write();
    } else if (type === "practice") {
        code_write();
    }
}