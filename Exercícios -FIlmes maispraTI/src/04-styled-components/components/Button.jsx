import React from 'react';
import styled, { css } from 'styled-components';

const variants = {
  solid: css`
    background-color: ${({ theme }) => theme.primary};
    color: #fff;
  `,
  outline: css`
    background-color: transparent;
    border: 2px solid ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
  `,
  ghost: css`
    background-color: transparent;
    color: ${({ theme }) => theme.text};
  `,
};

const StyledButton = styled.button`
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;
  ${({ variant }) => variants[variant] || variants.solid};

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(229, 9, 20, 0.5);
  }

  &:hover {
    transform: scale(1.05);
  }
`;

const Button = ({ children, variant = 'solid', ...props }) => (
  <StyledButton variant={variant} {...props}>
    {children}
  </StyledButton>
);

export default Button;