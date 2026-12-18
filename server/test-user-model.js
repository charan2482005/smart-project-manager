require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/userModel");

async function runTests() {
  const testEmail = `test-${Date.now()}@example.com`;

  try {
    // Connect to MongoDB
    await connectDB();
    console.log("\nStarting User Model Tests...\n");

    // Test 1: Valid user data
    const testUser = new User({
      fullName: "Test User",
      email: testEmail.toUpperCase(),
      password: "password123",
    });

    const err1 = testUser.validateSync();

    console.log(
      "Test 1 - Valid data validation:",
      err1 ? "FAIL" : "PASS"
    );

    // Test 2: Email lowercasing
    console.log(
      "Test 2 - Email lowercased:",
      testUser.email === testEmail ? "PASS" : "FAIL"
    );

    // Test 3: Default role
    console.log(
      "Test 3 - Default role:",
      testUser.role === "user" ? "PASS" : "FAIL"
    );

    // Test 4: Short password validation
    const badUser = new User({
      fullName: "Bad User",
      email: "bad@example.com",
      password: "short",
    });

    const err2 = badUser.validateSync();

    console.log(
      "Test 4 - Short password rejected:",
      err2?.errors?.password ? "PASS" : "FAIL"
    );

    // Test 5: Invalid email validation
    const badEmailUser = new User({
      fullName: "Bad Email",
      email: "not-an-email",
      password: "password123",
    });

    const err3 = badEmailUser.validateSync();

    console.log(
      "Test 5 - Invalid email rejected:",
      err3?.errors?.email ? "PASS" : "FAIL"
    );

    // Test 6: Save user and check password hashing
    await testUser.save();

    console.log("Test 6 - User saved:", "PASS");

    console.log(
      "Test 7 - Password hashed:",
      testUser.password !== "password123" &&
        testUser.password.startsWith("$2")
        ? "PASS"
        : "FAIL"
    );

    // Test 8: Correct password comparison
    const correctPassword = await testUser.comparePassword("password123");

    console.log(
      "Test 8 - Correct password comparison:",
      correctPassword ? "PASS" : "FAIL"
    );

    // Test 9: Incorrect password comparison
    const wrongPassword = await testUser.comparePassword("wrongpass");

    console.log(
      "Test 9 - Incorrect password rejected:",
      !wrongPassword ? "PASS" : "FAIL"
    );

    // Test 10: Password excluded from JSON
    const userObject = testUser.toJSON();

    console.log(
      "Test 10 - Password excluded from JSON:",
      userObject.password === undefined ? "PASS" : "FAIL"
    );

    // Test 11: Timestamps
    console.log(
      "Test 11 - createdAt exists:",
      testUser.createdAt instanceof Date ? "PASS" : "FAIL"
    );

    console.log(
      "Test 11 - updatedAt exists:",
      testUser.updatedAt instanceof Date ? "PASS" : "FAIL"
    );

    console.log("\nUser Model Tests Completed!");
  } catch (error) {
    console.error("\nTest execution failed:", error.message);
  } finally {
    // Remove only this test user
    await User.deleteOne({ email: testEmail }).catch(() => {});

    // Close MongoDB connection
    await mongoose.disconnect();

    console.log("Test database connection closed.");
  }
}

runTests();