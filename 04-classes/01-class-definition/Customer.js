/*
class Customer {
  firstName: string = '';
  lastName: string = '';
}

let customer1 = new Customer();

customer1.firstName = 'John';
customer1.lastName = 'Marston';

console.log(customer1);
*/
var Customer = /** @class */ (function () {
    function Customer(firstName, lastname) {
        this.firstName = firstName;
        this.lastName = lastname;
    }
    return Customer;
}());
var customer1 = new Customer('John', 'Marston');
console.log(customer1);
