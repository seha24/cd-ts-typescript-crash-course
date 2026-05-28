var Customer = /** @class */ (function () {
    function Customer(firstName, lastname) {
        this._firstName = firstName;
        this._lastName = lastname;
    }
    Object.defineProperty(Customer.prototype, "firstName", {
        get: function () {
            return this._firstName;
        },
        set: function (firstName) {
            this._firstName = firstName;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Customer.prototype, "lastName", {
        get: function () {
            return this._lastName;
        },
        set: function (lastname) {
            this._lastName = lastname;
        },
        enumerable: false,
        configurable: true
    });
    return Customer;
}());
var customer1 = new Customer('Arthur', 'Morgan');
console.log(customer1);
console.log('----------------');
customer1.firstName = 'Edward';
customer1.lastName = 'Teach';
console.log("pirate: ".concat(customer1.firstName, " ").concat(customer1.lastName));
