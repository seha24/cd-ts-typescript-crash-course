for (var i = 0; i < 5; i++) {
    console.log(i);
}
var reviews = [12, 34, 5, 6];
for (var i = 0; i < reviews.length; i++) {
    console.log(reviews[i]);
}
var total = 0;
for (var i = 0; i < reviews.length; i++) {
    total += reviews[i];
}
var average = total / reviews.length;
console.log("review average: ".concat(average));
