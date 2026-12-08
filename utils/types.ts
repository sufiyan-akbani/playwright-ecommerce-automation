export interface UserData {
  name: string;
  email: string;
  password: string;
  title: "Mr" | "Mrs";
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  firstName: string;
  lastName: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobile: string;
}

export interface PaymentData {
  nameOnCard: string;
  cardNumber: string;
  cvc: string;
  expiryMonth: string;
  expiryYear: string;
}

export interface ContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
