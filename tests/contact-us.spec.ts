import { test, expect } from "../fixtures";
import { faker } from "@faker-js/faker";
import { ContactData } from "../utils/types";
import validationCases from "../testdata/contactValidation.json";
import optionalFields from "../testdata/contactOptionalFields.json";

const validData = (): ContactData => ({
  name: faker.person.fullName(),
  email: faker.internet.email({ provider: "example.com" }),
  subject: "Order enquiry",
  message: "Hello, I would like to know the status of my order.",
});

test.describe("Contact Us form", () => {
  test("TC10 - Submit the form with valid data and an attachment @smoke @regression", async ({
    page,
    contactUsPage,
  }) => {
    page.on("dialog", async (d) => {
      await d.accept();
    });
    await contactUsPage.open();
    await contactUsPage.fill(validData(), true);
    await contactUsPage.submit();
    await contactUsPage.expectSuccess();
  });

  for (const c of validationCases) {
    test(`TC11 - Form is blocked when ${c.scenario} @regression`, async ({
      page,
      contactUsPage,
    }) => {
      page.on("dialog", async (d) => {
        await d.accept();
      });
      await contactUsPage.open();
      await contactUsPage.fill({ ...validData(), ...c.override });
      await contactUsPage.submitExpectingValidationError();
      await contactUsPage.expectNoSuccess();
      expect(
        await contactUsPage.isFieldValid(
          c.field as "name" | "email" | "subject" | "message",
        ),
      ).toBe(false);
    });
  }

  for (const c of optionalFields) {
    test(`TC12 - Form currently accepts submission when ${c.scenario} @regression`, async ({
      page,
      contactUsPage,
    }) => {
      page.on("dialog", async (d) => {
        await d.accept();
      });
      test.info().annotations.push({
        type: "known-issue",
        description: "Site does not enforce required validation on this field",
      });
      await contactUsPage.open();
      await contactUsPage.fill({ ...validData(), ...c.override });
      await contactUsPage.submit();
      await contactUsPage.expectSuccess();
    });
  }
});
