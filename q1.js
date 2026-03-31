//  Write a function that takes a positive integer and returns the next smaller positive integer containing the same digits. For example, if the input is 321, the output should be 312. If there is no smaller positive integer that can be formed using the same digits, return -1.

function nextSmaller(num) {
    let digits = num.toString().split('');
    let i = digits.length - 2;

    while (i >= 0 && digits[i] <= digits[i + 1]) {
        i--;
    }

    if (i < 0) {
        return -1;
    }

    let j = digits.length - 1;
    while (digits[j] >= digits[i]) {
        j--;
    }

    [digits[i], digits[j]] = [digits[j], digits[i]];
    let result = digits.slice(0, i + 1).concat(digits.slice(i + 1).reverse()).join('');

    return parseInt(result);
}

let num = 321;
console.log(nextSmaller(num));