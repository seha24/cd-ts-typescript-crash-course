class Customer {
  private _firstName: string;
  private _lastName: string;

  constructor(firstName: string, lastname: string) {
    this._firstName = firstName;
    this._lastName = lastname;
  }

  get firstName(): string {
    return this._firstName;
  }

  set firstName(firstName: string) {
    this._firstName = firstName;
  }

  get lastName(): string {
    return this._lastName;
  }

  set lastName(lastname: string) {
    this._lastName = lastname;
  }
}

let customer1 = new Customer('Arthur', 'Morgan');
console.log(customer1);

console.log('----------------');
customer1.firstName = 'Edward';
customer1.lastName = 'Teach';
console.log(`pirate: ${customer1.firstName} ${customer1.lastName}`);
