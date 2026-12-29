import React from 'react';
import { Link } from 'react-router-dom';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    // No remote logging: this concept does not transmit diagnostic or user data.
    if (import.meta.env?.DEV) console.error('Concept UI render error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="not-found wrap" id="main-content">
          <span className="eyebrow">500 · Display error</span>
          <h1>This page could not be displayed.</h1>
          <p>No taxpayer information has been submitted. Return to the concept home page and try again.</p>
          <Link to="/" className="button button-primary">Return home</Link>
        </main>
      );
    }
    return this.props.children;
  }
}
