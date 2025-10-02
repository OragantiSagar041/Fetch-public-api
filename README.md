# Fetch and Display API Data

This project is a simple web application that demonstrates how to use the JavaScript Fetch API to get user data from a public API and display it on a webpage.

## Project Overview

The goal of this project is to fetch user data from the [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) public API and render it dynamically on the front end[2]. It showcases asynchronous JavaScript, JSON parsing, and basic error handling[2].

### Features

*   Fetches user data from a public API.
*   Displays user name, email, and address in a card-based layout.
*   Includes a "Reload Data" button to refetch the information.
*   Handles network errors gracefully and displays an error message to the user.

### Technologies Used

*   **HTML5**: For the basic structure of the webpage[1].
*   **CSS3**: For styling the user data cards and layout[1].
*   **JavaScript (ES6+)**: For fetching data and manipulating the DOM.
*   **Fetch API**: For making asynchronous HTTP requests.

## Getting Started

To run this project locally, follow these steps:

1.  **Clone or download the repository:**
    Save the `index.html`, `style.css`, and `script.js` files into a single folder on your local machine.

2.  **Open the application:**
    Open the `index.html` file in your web browser (e.g., Chrome, Firefox).

## How to Use

*   The user data will be fetched and displayed automatically when the page loads.
*   Click the **Reload Data** button to fetch the data again.
*   To test error handling, disconnect from the internet and click the reload button. An error message will appear.
