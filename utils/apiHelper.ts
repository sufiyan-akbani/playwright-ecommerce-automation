import { APIRequestContext } from "@playwright/test";
import { UserData } from "./types";
import { logger } from "./logger";

/**
 * The AUT ships a public REST API. We use it for test SET-UP / TEAR-DOWN so UI tests
 * only exercise the feature under test (faster + far less flaky than clicking through signup).
 * NOTE: the API returns JSON *as text/html*, so we parse the text body ourselves.
 */
async function parse(res: { text(): Promise<string> }) {
  return JSON.parse(await res.text()) as {
    responseCode: number;
    message: string;
  };
}

export async function createUserViaApi(
  request: APIRequestContext,
  user: UserData,
): Promise<void> {
  const res = await request.post("/api/createAccount", {
    form: {
      name: user.name,
      email: user.email,
      password: user.password,
      title: user.title,
      birth_date: user.birthDay,
      birth_month: user.birthMonth,
      birth_year: user.birthYear,
      firstname: user.firstName,
      lastname: user.lastName,
      company: user.company,
      address1: user.address1,
      address2: user.address2,
      country: user.country,
      zipcode: user.zipcode,
      state: user.state,
      city: user.city,
      mobile_number: user.mobile,
    },
  });
  const body = await parse(res);
  if (body.responseCode !== 201) {
    throw new Error(
      `createAccount failed: ${body.responseCode} ${body.message}`,
    );
  }
  logger.info(`API: created user ${user.email}`);
}

/** Never throws - cleanup must not hide the real test failure. */
export async function deleteUserViaApi(
  request: APIRequestContext,
  email: string,
  password: string,
): Promise<void> {
  try {
    const res = await request.delete("/api/deleteAccount", {
      form: { email, password },
    });
    const body = await parse(res);
    logger.info(`API: delete ${email} -> ${body.responseCode} ${body.message}`);
  } catch (err) {
    logger.warn(`API: cleanup failed for ${email}: ${String(err)}`);
  }
}
