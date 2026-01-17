import React from 'react';

interface ButtonProps {
  variant?: "contained" | "outlined";
}

export const Button: React.FC<ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>> = ({
                                                                                                variant = "outlined",
                                                                                                className = '', // Извлекаем className отдельно
                                                                                                ...restProps
                                                                                              }) => {
  // Объединяем классы правильно
  const buttonClassName = `button button-${variant} ${className}`.trim();

  return (
    <button {...restProps} className={buttonClassName} />
  );
};