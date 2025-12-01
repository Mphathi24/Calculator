let input_num: string = "";
let output_num = document.getElementById("display") as HTMLInputElement;

function addnum(value: string): void {
    input_num += value;
    output_num.value = input_num;
}

function clearWindow(): void {
    input_num = "";
    output_num.value = "";
}

function removeFromInput(): void {
    input_num = input_num.slice(0, -1);
    output_num.value = input_num;
}

function calculate(): void {
    try {
        // Use the Function constructor instead of eval
        let result = new Function('return ' + input_num)();
        output_num.value = result.toString();
        input_num = result.toString();
    } catch (e) {
        output_num.value = "Error";
        input_num = "";
    }
}
