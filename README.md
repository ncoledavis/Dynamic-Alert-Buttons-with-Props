# Dynamic Toolbar Assignment

A React + Vite project demonstrating dynamic component rendering with props.https://youtu.be/7ui-5gOIG0k

## Requirements Fulfilled

### 1. AlertButton Component (`src/AlertButton.jsx`)
- Accepts `message` and `children` as props.
- Renders a button that triggers `alert(message)` on click.
- Displays `children` as the button label.

### 2. Data Structure (`src/Toolbar.jsx`)
- Defined a `buttons` array of objects, each with a unique `id`, `message`, and `children` property.

### 3. Enhanced Toolbar Component (`src/Toolbar.jsx`)
- Uses `.map()` to iterate over the `buttons` array.
- Returns an `AlertButton` component for each object.
- Passes `message` and `children` from the object as props.
- Assigns a unique `key` prop using `button.id` for stable identity tracking.

## Running the Project

```bash
npm install
npm run dev
```
