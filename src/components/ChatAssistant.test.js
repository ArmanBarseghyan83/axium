import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ChatAssistant, { getAnswer } from './ChatAssistant';

test('answers common questions and routes unknown questions to contact', () => {
  expect(getAnswer('How much will my ADU cost?')).toMatch(/Pricing depends/);
  expect(getAnswer('Do you serve Glendale?')).toMatch(/Greater Los Angeles/);
  expect(getAnswer('Can you design a spaceship?')).toMatch(/specific question/);
  render(<ChatAssistant />);
  fireEvent.click(screen.getByRole('button', { name: 'Open AXIUM assistant' }));
  fireEvent.click(screen.getByRole('button', { name: 'What areas do you serve?' }));
  expect(screen.getByText(/We serve Greater Los Angeles/)).toBeTruthy();
  fireEvent.change(screen.getByLabelText('Your question'), { target: { value: 'Can you design a spaceship?' } });
  fireEvent.click(screen.getByRole('button', { name: 'Send question' }));
  expect(screen.getByText(/our team is best placed/)).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Contact our team' }).getAttribute('href')).toBe('#contact');
  fireEvent.click(screen.getByRole('button', { name: 'Close chat' }));
  expect(screen.queryByRole('log')).toBeNull();
});
