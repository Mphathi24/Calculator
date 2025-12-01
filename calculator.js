var input_num = "";
var output_num = document.getElementById("display");
function addnum(value) {
    input_num += value;
    output_num.value = input_num;
}
function clearWindow() {
    input_num = "";
    output_num.value = "";
}
function removeFromInput() {
    input_num = input_num.slice(0, -1);
    output_num.value = input_num;
}
function calculate() {
    try {
        var result = eval(input_num);
        output_num.value = result.toString();
        input_num = result.toString();
    }
    catch (e) {
        output_num.value = "Error";
        input_num = "";
    }
}
