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

class Customer {
  firstName: string;
  lastName: string;

  constructor(firstName: string, lastname: string) {
    this.firstName = firstName;
    this.lastName = lastname;
  }
}

let customer1 = new Customer('John', 'Marston');
console.log(customer1);
