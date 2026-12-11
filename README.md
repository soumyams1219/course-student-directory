# Course Student Directory

A simple and responsive Course Student Directory built using Next.js, React, TypeScript, and Tailwind CSS.

This project displays student information using a reusable, strongly typed `StudentCard` component.

## Features

- Displays four student records.
- Reusable StudentCard component.
- TypeScript interfaces and union types for props.
- Responsive two-column student card layout.
- Shared header using the Next.js root layout.
- Styled using Tailwind CSS.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- Node.js and npm

## Project Structure

```text
student-portal/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── StudentCard.tsx
├── public/
├── package.json
├── package-lock.json
└── README.md
```

## Installation

1. Clone or download the project.
2. Open the project folder in your terminal.
3. Install the dependencies:

```bash
npm install
```

## Run the Application

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

http://localhost:3000

## TypeScript Verification

Run the following command to check for TypeScript errors:

```bash
npx tsc --noEmit
```
## Screenshots

### Desktop View
![Desktop View](screenshots/desktop-view.png)

### Mobile View
![Mobile View](screenshots/mobile-view.png)

## StudentCard Component – Props Explanation

The `StudentCard` component accepts three props:

| Prop | Type | Description |
|---|---|---|
| `name` | `string` | Student's name |
| `course` | `string` | Student's course |
| `status` | `'Enrolled' \| 'Pending'` | Student's enrollment status |

The component uses TypeScript to define the expected prop types. This helps prevent incorrect values and allows the same component to display different student information.

## Learning Outcome

Through this project, I learned how to:

- Create reusable React components.
- Pass data using props.
- Define component props using TypeScript.
- Use union types.
- Build responsive layouts with Tailwind CSS.
- Use the Next.js App Router and shared root layout.

