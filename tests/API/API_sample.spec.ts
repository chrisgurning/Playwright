import { test, expect, APIRequestContext } from "@playwright/test";

let apiContext: APIRequestContext;

test.beforeAll(async ({ playwright }) => {
  apiContext = await playwright.request.newContext({
    baseURL: 'https://reqres.in',
    extraHTTPHeaders: {
      'x-api-key': 'reqres-free-v1',
      'Content-Type': 'application/json'
    }
  });
});

test('get users with pagination', async ({ }) => {

  const response = await apiContext.get('/api/users', {
    params: {
      page: 2,
      per_page: 3
    }
  });

  expect(response.ok()).toBeTruthy();

  const responseObject = await response.json();
  console.log(responseObject);
});

test('POST create user', async ({  }) => {
    
    const response = await apiContext.post('/api/users', {
        data: {
        name: 'John Doe',
        job: 'Developer'
        }
    });

    console.log("Status:", response.status());
    // console.log("Body:", await response.text());
    const responseObject = await response.json();
    console.log(responseObject);

    expect(response.ok()).toBeTruthy();

    // Optional assertions
    expect(responseObject).toHaveProperty('id');
    expect(responseObject).toHaveProperty('createdAt');
});

test('POST login user', async () => {

  const response = await apiContext.post('/api/login', {
    data: {
      email: 'eve.holt@reqres.in',
      password: 'cityslicka'
    }
  });
  const requestId = response.headers()['x-request-id'];

  console.log("RequestId:", requestId)
  console.log("Status:", response.status());
  const responseObject = await response.json();
  console.log(responseObject);

  expect(response.ok()).toBeTruthy();
  expect(responseObject).toHaveProperty('token');
});
