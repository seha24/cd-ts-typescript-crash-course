let sports1: string[] = ['Football', 'Basketball', 'Handball', 'Tennis'];

console.log('1-----------------------');
sports1.forEach((element) => {
  console.log(element);
});

console.log('2-----------------------');

for (let i = 0; i < sports1.length; i++) {
  console.log(sports1[i]);
}

console.log('3-----------------------');
for (const sport of sports1) {
  console.log(sport);
}

console.log('4-----------------------');
for (const sport of sports1) {
  if (sport === 'Football') {
    console.log(`my favorite sport is ${sport}`);
  } else {
    console.log(sport);
  }
}
