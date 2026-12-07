const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("../server");

test("student API supports listing, adding and deleting students", async () => {
  const server = http.createServer(app);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    const home = await fetch(baseUrl);
    assert.equal(home.status, 200);
    assert.match(await home.text(), /Student Management/);

    const initialResponse = await fetch(`${baseUrl}/api/students`);
    assert.equal(initialResponse.status, 200);
    assert.ok(Array.isArray(await initialResponse.json()));

    const addResponse = await fetch(`${baseUrl}/api/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test Student",
        email: "test@example.com",
        course: "Software Development"
      })
    });
    assert.equal(addResponse.status, 201);
    const addedStudent = await addResponse.json();
    assert.equal(addedStudent.name, "Test Student");

    const deleteResponse = await fetch(`${baseUrl}/api/students/${addedStudent.id}`, {
      method: "DELETE"
    });
    assert.equal(deleteResponse.status, 200);

    const missingResponse = await fetch(`${baseUrl}/api/students/999999`, {
      method: "DELETE"
    });
    assert.equal(missingResponse.status, 404);
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});
