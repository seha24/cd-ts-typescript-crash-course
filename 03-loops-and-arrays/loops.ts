for (let i = 0; i < 5; i++) {
  console.log(i);
}

let reviews: number[] = [12, 34, 5, 6];

for (let i = 0; i < reviews.length; i++) {
  console.log(reviews[i]);
}

let total: number = 0;
for (let i = 0; i < reviews.length; i++) {
  total += reviews[i];
}

let average: number = total / reviews.length;
console.log(`review average: ${average}`);
