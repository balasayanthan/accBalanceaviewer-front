# AccountBalanceViewer

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.0.5.

This is the **Angular 20 standalone component** frontend for the **Account Balance Viewer** web application. It allows authenticated users to upload `.tsv` account balance files, view balances for selected month/year, and inspect account balance history. This project uses **Angular Material** for UI and communicates with a .NET backend secured by **JWT authentication**.

---

## 📦 Features

- 🔐 Login with JWT-based authentication
- 📁 Upload `.tsv` account balance files (1 month per file)
- 📊 View balances by month and year
- 🕒 View historical balances per account
- 💡 Angular 18 with standalone components (no NgModules)
- 🎨 Responsive UI with Angular Material
- ✅ Unit tests with Jasmine & Karma

---

## 🚀 Technologies Used

- Angular 20
- RxJS
- Angular Material
- JWT Authentication
- TypeScript
- Karma + Jasmine for Unit Testing

---

## 🛠️ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://bitbucket.org/sayan-dev1/accountbalanceviewer-frontend.git
cd accountbalanceviewer-frontend
```
npm install

export const environment = {
  production: false,
  apiUrl: 'https://localhost:44315/api' // .NET backend URL
};

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
