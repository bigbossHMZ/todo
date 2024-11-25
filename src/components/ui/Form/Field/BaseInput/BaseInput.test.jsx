import { fireEvent, render, screen } from '@testing-library/react';
import { default as BaseInput } from './BaseInput';

describe('BaseInput', () => {
    // Test are grouped by functionality.
    describe('Rendering', () => {
        // Basic rendering tests
        test('renders input element with default props', () => {
            // industry standard follow A-A-A principle :

            // Arrange
            render(<BaseInput name='test-input' />);

            // Act
            const inputElement = screen.getByRole('textbox');

            // Assert
            expect(inputElement).toBeInTheDocument();
            expect(inputElement).toHaveAttribute('type', 'text') // default type
            expect(inputElement).toHaveAttribute('name', 'test-input')
        });

        test('renders with error message when validation fails', async () => {
            // Arrange
            const errorMessage = 'There was an error with the inputed value.';
            const validationFn = (value) => {
                return {
                    isValid: false,
                    errorMessage: errorMessage
                }
            }

            render(
                <BaseInput
                    name='test-input'
                    validate={validationFn}
                />
            );

            // Act
            const inputElement = screen.getByRole('textbox');
            fireEvent.change(inputElement, { target: { value: 'test' } });
            fireEvent.blur(inputElement);

            // Assert
            const errorSpan = await screen.findByRole('alert');
            expect(errorSpan).toHaveTextContent(errorMessage);
            expect(inputElement).toHaveAttribute('aria-invalid', 'true');
            expect(inputElement).toHaveAttribute('aria-describedby', 'test-input-error');
        });
    });

    describe('Props', () => {
        // props handling tests
    });

    describe('User Interactions', () => {
        // Interaction tests
    });

    describe('Validation', () => {
        // Validation logic tests
    });

    describe('Accessibility', () => {
        // Accessibility tests
    })
})
