'use client';
import '../styles/globals.css';
import { useState } from 'react';
import { ThemeProvider, createGlobalStyle } from 'styled-components';
import Navbar from '../components/Navbar';

const lightTheme = { background: '#f0f2f5', color: '#111' };
const darkTheme = { background: '#111', color: '#f0f2f5' };

const GlobalStyle = createGlobalStyle`
  body {
    background-color: ${props => props.theme.background};
    color: ${props => props.theme.color};
    transition: 0.3s;
  }
`;

export default function RootLayout({ children }) {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <html lang="en">
      <head />
      <body>
        <ThemeProvider theme={theme === 'light' ? lightTheme : darkTheme}>
          <GlobalStyle />
          <Navbar toggleTheme={toggleTheme} />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
