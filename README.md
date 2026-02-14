# Node.js Task - 1 – People Management

### Project Description

This Node.js application allows you to manage data for up to 10 people.
It is a **training project** designed for learning and practicing Node.js and command-line applications.
You can add, view, delete, and list people with their full name and city.

---

### Setup Instructions

1. Make sure **Node.js** and **npm** are installed.
2. Install required packages (if `node_modules` is not included):

   ```bash
   npm install
   ```

   > This will install all dependencies listed in `package.json` (e.g., yargs).

---

### Available Commands

#### 1. Add a new person

```bash
node app.js add --id=1 --fname=Dina --lname=Saba --city=Tartus --age=28
```

- **id**: unique numeric ID (required)
- **fname**: first name (required)
- **lname**: last name (required)
- **city**: city (required)
- **age**: numeric age (required)

---

#### 2. View people

- **View all people**

```bash
node app.js view
```

- **View a specific person by ID**

```bash
node app.js view --id=1
```

---

#### 3. Delete people

- **Delete all people**

```bash
node app.js delete
```

- **Delete a specific person by ID**

```bash
node app.js delete --id=1
```

---

#### 4. List full name and city

- **List all people**

```bash
node app.js list
```

- **List a specific person by ID**

```bash
node app.js list --id=1
```

---

### Notes

- Maximum of **10 people** can be added.
- Before running any commands, make sure all required packages are installed:

  ```bash
  npm install
  ```

- The `peopleData.json` file will be automatically created when you add the first person, so you **don’t need to include it manually**.
- All commands validate that **id** and **age** are numbers.
