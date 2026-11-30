import { faker } from '@faker-js/faker';
import { UserData } from './types';

/**
 * Generates a unique user for every call so tests are independent and can run in parallel.
 * Static/shared accounts are a classic source of flaky tests.
 */
export function generateUser(overrides: Partial<UserData> = {}): UserData {
  console.log("faker.person.firstName()",faker.person.firstName())
  console.log("faker.person.lastName()",faker.person.lastName())
  const firstName = faker.person.firstName().replace(/[^a-zA-Z]/g, '');
  const lastName = faker.person.lastName().replace(/[^a-zA-Z]/g, '');
  const unique = `${Date.now()}${faker.string.alphanumeric(5).toLowerCase()}`;

  return {
    name: `${firstName} ${lastName}`,
    email: `qa.${unique}@example.com`,
    password: 'Test@12345',
    title: 'Mr',
    birthDay: '15',
    birthMonth: '5',
    birthYear: '1990',
    firstName,
    lastName,
    company: 'QA Corp',
    address1: faker.location.streetAddress(),
    address2: faker.location.secondaryAddress(),
    country: 'India',
    state: faker.location.state(),
    city: faker.location.city(),
    zipcode: faker.string.numeric(6),
    mobile: faker.string.numeric(10),
    ...overrides,
  };
}
