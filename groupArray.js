const submissions = [
  ["Alice", "Math", 80],
  ["Bob", "Math", 70],
  ["Alice", "Science", 90],
  ["Bob", "Science", 60],
  ["Alice", "Math", 85]
];

// Transform using reduce
const result = submissions.reduce((acc, [student, subject, score]) => {
    if (!acc[student]) {
        acc[student] = {};
    }

    if (!acc[student][subject]) {
        acc[student][subject] = [];
    }

    acc[student][subject].push(score)

    return acc;
}, {});

// console.log(result);

const averages = {}
for  (let student in result) {
    averages[student] = {};

    for (let subject in result[student]){
        // Get scores
        const scores = result[student][subject];
        
        // Calculate total
        const total = scores.reduce((sum, sc) => sum + sc, 0);

        // calculate avg
        const avg = total / scores.length;

        //Round to 1 decimal
        averages[student][subject] = Math.round(avg * 10) / 10;
    }
}

console.log(result);
console.log(averages);