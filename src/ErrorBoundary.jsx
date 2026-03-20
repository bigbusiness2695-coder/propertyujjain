import React from 'react';

export default class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ errorInfo });
        console.error("ErrorBoundary caught an error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: '40px', background: '#222', color: 'white', minHeight: '100vh', fontFamily: 'monospace' }}>
                    <h1 style={{ color: '#ff4444' }}>React Application Crash</h1>
                    <p style={{ fontSize: '18px', fontWeight: 'bold' }}>{this.state.error && this.state.error.toString()}</p>
                    <pre style={{ background: '#111', padding: '20px', overflowX: 'auto' }}>
                        {this.state.errorInfo && this.state.errorInfo.componentStack}
                    </pre>
                </div>
            );
        }
        return this.props.children;
    }
}
