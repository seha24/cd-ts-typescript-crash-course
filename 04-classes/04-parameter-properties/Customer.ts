class Customer {
  constructor(
    private _firstName: string,
    private _lastName: string,
  ) {}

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

let customer1 = new Customer('Jesse', 'Pinkman');
console.log(`${customer1.firstName} ${customer1.lastName}`);
