import { SIZES, VARIANTS } from '@/components/ui/constants';
import { capitalize } from '@/components/ui/utils';
import { fireEvent, render, screen } from '@testing-library/react';
import { default as BaseInput } from './BaseInput';

console.log('uiStyles:', require('../../../styles/ui.module.css'));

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

        test('renders with disabled state', () => {
            // Arrange
            const initialValue = 'initial value';
            const onChangeMock = jest.fn();
            const onBlurMock = jest.fn();

            render(
                <BaseInput
                    name='test-input'
                    value={initialValue}
                    disabled={true}
                    onChange={onChangeMock}
                    onBlur={onBlurMock}
                />
            )

            // Act
            const inputElement = screen.getByRole('textbox');
            fireEvent.change(inputElement, { target: { value: 'new value' } });
            fireEvent.blur(inputElement);


            // Assert
            expect(inputElement).toHaveAttribute('disabled');
            expect(inputElement).toHaveAttribute('aria-disabled', 'true');

            expect(inputElement).toBeDisabled();
            expect(inputElement).toHaveValue(initialValue);
            expect(onChangeMock).not.toHaveBeenCalled();
        });

        describe('testing variants rendering', () => {
            test('render with default variants props', () => {
                // Arrange
                render(
                    <BaseInput
                        name='test-input'
                    />
                );

                // Act
                const inputElement = screen.getByRole('textbox');

                // Assert
                // test base classes
                expect(inputElement).toHaveClass('input', 'field');

                // test variant classes
                expect(inputElement).toHaveClass('bgPrimary');
                expect(inputElement).toHaveClass('txtSecondary');
                expect(inputElement).toHaveClass('medium');
                expect(inputElement.className).not.toContain('border');

            });

            test('handles invalid variant gracefully', () => {
                // Arrange
                const consoleError = jest.spyOn(console, 'error').mockImplementation(() => { });

                render(
                    <BaseInput
                        name='test-input'
                        bgVariant="invalidVariant"
                    />
                );

                // Act
                const inputElement = screen.getByRole('textbox');

                // Assert
                expect(inputElement).toHaveClass('bgPrimary');  // Falls back to default
                expect(consoleError).toHaveBeenCalled();  // Optional: verify error was logged

                // Cleanup
                consoleError.mockRestore();
            });

            for (const variant of Object.values(VARIANTS)) {
                describe(`${variant} variant`, () => {
                    test(`renders with ${variant} background variant`, () => {
                        // Arrange
                        const expectedClassName = `bg${capitalize(variant)}`
                        render(
                            <BaseInput
                                name='test-input'
                                bgVariant={variant}
                            />
                        )

                        // Act
                        const inputElement = screen.getByRole('textbox');

                        // Assert
                        expect(inputElement).toHaveClass(expectedClassName);
                        // Verfiy other variants remain at default
                        expect(inputElement).toHaveClass('txtSecondary');
                        expect(inputElement.className).not.toContain('border');
                    });

                    test(`render with ${variant} border variant`, () => {
                        // Arrange
                        const expectedClassName = `border${capitalize(variant)}`
                        render(
                            <BaseInput
                                name='test-input'
                                borderVariant={variant}
                            />
                        )

                        // Act
                        const inputElement = screen.getByRole('textbox');

                        // Assert
                        expect(inputElement).toHaveClass(expectedClassName);
                        expect(inputElement).toHaveClass('bgPrimary');
                        expect(inputElement).toHaveClass('txtSecondary');
                    });

                    test(`render with ${variant} text variant`, () => {
                        // Arrange
                        const expectedClassName = `txt${capitalize(variant)}`
                        render(
                            <BaseInput
                                name='test-input'
                                txtVariant={variant}
                            />
                        )

                        // Act
                        const inputElement = screen.getByRole('textbox');

                        // Assert
                        expect(inputElement).toHaveClass(expectedClassName);
                        expect(inputElement).toHaveClass('bgPrimary');
                        expect(inputElement.className).not.toContain('border');
                    });
                });
            };

            for (const size of Object.values(SIZES)) {
                test(`render with ${size} size`, () => {
                    // Arrange
                    render(
                        <BaseInput
                            name='test-input'
                            size={size}
                        />
                    );

                    // Act
                    const inputElement = screen.getByRole('textbox');
                    // Debug
                    console.log('Element className:', inputElement.className);
                    console.log('Size being tested:', size);

                    // Assert
                    expect(inputElement).toHaveClass(size);
                    // Verify base classes remain
                    expect(inputElement).toHaveClass('input', 'field');
                });
            }
        });




        test('renders with required state', () => {

        });

        test('renders with type date', () => {

        });

        test('renders with type checkbox', () => {

        });

        test('renders with type datetime-local', () => {

        });

        test('renders with type text', () => {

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
