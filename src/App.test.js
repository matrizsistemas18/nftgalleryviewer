// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders nftgalleryviewer title', () => {
    render(<App />);
    const titleElement = screen.getByText(/nftgalleryviewer/i);
    expect(titleElement).toBeInTheDocument();
});
