var sports1 = ['Football', 'Basketball', 'Handball', 'Tennis'];
console.log('1-----------------------');
sports1.forEach(function (element) {
    console.log(element);
});
console.log('2-----------------------');
for (var i = 0; i < sports1.length; i++) {
    console.log(sports1[i]);
}
console.log('3-----------------------');
for (var _i = 0, sports1_1 = sports1; _i < sports1_1.length; _i++) {
    var sport = sports1_1[_i];
    console.log(sport);
}
console.log('4-----------------------');
for (var _a = 0, sports1_2 = sports1; _a < sports1_2.length; _a++) {
    var sport = sports1_2[_a];
    if (sport === 'Football') {
        console.log("my favorite sport is ".concat(sport));
    }
    else {
        console.log(sport);
    }
}
