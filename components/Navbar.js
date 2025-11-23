'use client';

import styled from 'styled-components';

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  padding: 1rem 2rem;
  background-color: #1f1f1f;
  color: white;
`;

const ToggleButton = styled.button`
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 1rem;
`;



export default function Navbar({ toggleTheme }) {
  return (
    <Nav>
      <h1>Crypto/NFT</h1>
      <ToggleButton onClick={toggleTheme}>☀️</ToggleButton>
    </Nav>
  );
}
