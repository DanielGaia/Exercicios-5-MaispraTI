import React from 'react';
import styled from 'styled-components';

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: ${({ theme }) => theme.primary};
  color: #fff;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 4px 10px ${({ theme }) => theme.shadow};
`;

const Logo = styled.h1`
  font-size: 1.5rem;
  font-weight: bold;
`;

const Toggle = styled.button`
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: #fff;
`;

const Cart = styled.div`
  font-size: 1.2rem;
`;

const Navbar = ({ themeName, setThemeName }) => {
  const toggleTheme = () => setThemeName(themeName === 'light' ? 'dark' : 'light');

  return (
    <Nav>
      <Logo>Filmes</Logo>
      <Toggle onClick={toggleTheme}>{themeName === 'light' ? '🌞' : '🌙'}</Toggle>
      <Cart>🛒</Cart>
    </Nav>
  );
};

export default Navbar;