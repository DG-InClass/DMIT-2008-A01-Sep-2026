// tests/Byline.test.js
import { render, screen } from '@testing-library/react';
import Byline from '../components/Byline';
import '@testing-library/jest-dom'; // set up the browser

test('byline should include the author name', () => {
    // Arrange
    render(<Byline author="Dan Gilleland" />);
    // Act
    const someElement = screen.queryByText('by Dan Gilleland');
    // Assert
    expect(someElement).toBeInTheDocument();
});

test('byline should include some other author name', () => {
    render(<Byline author="Stewart Dent" />);
    const someElement = screen.queryByText('by Stewart Dent');
    expect(someElement).toBeInTheDocument();
});

test('byline should link to the author GitHub profile', () => {
    render(<Byline author="Dan Gilleland" githubUserName="dgilleland" />);
    const actualElement = screen.getByText('GitHub Profile');
    expect(actualElement).toBeInTheDocument();
    expect(actualElement.href).toBe('https://github.com/dgilleland');
});

test('byline should not have a GitHub profile', () => {
    render(<Byline author="Dan Gilleland" />);
    const element = screen.queryByText('GitHub Profile');
    expect(element).not.toBeInTheDocument();
});

test('byline link to GitHub profile should open in a new tab', () => {
    render(<Byline author="Stewart Dent" githubUserName="stewdent" />);
    const actualElement = screen.getByText('GitHub Profile');
    expect(actualElement).toBeInTheDocument();
    expect(actualElement.target).toBe('_blank');
});
