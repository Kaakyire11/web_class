// About Me

const name = "Baah Kaakyire Katakyie";
const age = 17; // Replace 18 with your actual age
const programme = "Computer Engineering";

console.log(`My name is ${name}, and I study ${programme}.`);

const yearsUntil30 = 30 - age;

console.log(`I will turn 30 in ${yearsUntil30} years.`);

// Grade calculator

function getGrade(score) {
    if (score >= 80) {
        return "A";
    } else if (score >= 70) {
        return "B";
    } else if (score >= 60) {
        return "C";
    } else {
        return "F";
    }
}

const scores = [85, 72, 64, 91, 55];

for (const score of scores) {
    console.log(`Score: ${score}, Grade: ${getGrade(score)}`);
}

// Bonus: calculate the average score

function getAverage(scoreList) {
    let total = 0;

    for (const score of scoreList) {
        total += score;
    }

    return total / scoreList.length;
}

console.log(`Average score: ${getAverage(scores)}`);