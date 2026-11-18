// tests/TodoList.test.js
/*
    To run the tests once, type the following in the terminal:
        npm run test
    To run the tests continuously (good while editing the files):
        npm run test:watch
*/
// Importing functions to help with testing
import { fireEvent, render, screen, act } from "@testing-library/react";
import '@testing-library/jest-dom'; // brings in the browser simulation

import TodoList from '../components/TodoList';

// (note: the jest.config.js settings are making the `test()` and `expect()` functions globally available)

test('todo list title renders correctly', () => {
    // Arrange - Setting up the system under test (SUT)
    render(<TodoList />);
    // Act - Do the action/behaviour we want to test/prove
    const titleElement = screen.getByText('Our Todo List');
    // Assert - State what should have happened
    expect(titleElement).toBeInTheDocument();
});

test('todo is added successfully', () => {
    // Arrange
    render(<TodoList />);
    const inputElement = screen.getByLabelText('New Todo');
    const buttonElement = screen.getByText('Add Todo');
    const listElement = screen.getByTestId('todo-item-list');
    const EXPECTED_STRING = 'Learn Testing in JavaScript';

    // Let's put the text in our input element
    fireEvent.change(inputElement, {
        target: { value: EXPECTED_STRING }
    });
    // Let's do a quick "sanity check" that the text was entered into the inputElement
    expect(inputElement.value).toBe(EXPECTED_STRING);

    // Act
    act(() => {
        buttonElement.click();
    });

    // Assert
    expect(listElement).toHaveTextContent(EXPECTED_STRING); // todo added
    expect(inputElement.value).toBe(''); // the input was cleared
});
