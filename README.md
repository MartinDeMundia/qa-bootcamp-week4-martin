# QA Bootcamp, Week 4: Java Starter - Mugambi M. Mundia

A small Maven project for Monday and Tuesday of Week 4. The aim is to understand how an existing Java project works, make changes and run tests. We build on the validator from Week 2 (TypeScript) and Week 3 (Python), rather than starting a new project from scratch.

## What is in it

| Path | What it contains |
|---|---|
| `src/main/java/.../validator` | User, Settings and ProfileValidator classes |
| `src/test/java/.../validator` | JUnit tests for the profile validator |
| `src/test/java/.../api` | REST Assured tests for the Toolshop API |
| `pom.xml` | Maven dependencies and project configuration |

## What I worked on

- Read and understood the existing Java classes.
- Practised Java methods, constructors, data types and conditional statements.
- Worked with `null` checks to handle missing values safely.
- Added `notificationLabel()` to the `ProfileValidator` class.
- Added three JUnit tests to check the notification labels.

The `notificationLabel()` method returns:

| Notification setting | Result |
|---|---|
| `true` | `on` |
| `false` | `off` |
| `null` | `not set` |
| Missing settings | `not set` |

The existing `isNotified()` method is also retained. It returns `true` or `false` depending on the notification setting.

## Run the tests

Use the Maven wrapper so you don't need to install Maven separately.

**Mac or Linux**

Run all tests:

```bash
./mvnw test
```

Run only the profile validator tests:

```bash
./mvnw test -Dtest=ProfileValidatorTest
```

Run only the Toolshop API tests:

```bash
./mvnw test -Dtest=ToolshopApiTest
```

**Windows**

Run all tests:

```bash
mvnw.cmd test
```

Run only the profile validator tests:

```bash
mvnw.cmd test -Dtest=ProfileValidatorTest
```

Maven compiles the project and runs the selected JUnit tests. Without `-Dtest`, it runs the full test suite.

The first run downloads Maven and the required libraries, so it may take a few minutes and requires an internet connection.

## Java version

JDK 17 or newer is required. JDK 21 is recommended.

Check your installed Java version:

```bash
java -version
```

## Can't install Java?

Open the repository on GitHub, select **Code**, then **Codespaces**, and choose **Create codespace**.

The `.devcontainer` folder provides the Java and Maven setup. Codespaces has a monthly free allowance, so use it if the local setup gives you trouble.

## What I learned

- Working with Java classes and methods.
- Using JUnit annotations and assertions such as `@Test`, `assertTrue`, `assertFalse` and `assertEquals`.
- Handling missing values using `null` checks.
- Writing tests for different scenarios.
- Running tests and understanding compilation errors and assertion failures.
- Using Maven to run the test suite.

## Current branch

`week4-day16`