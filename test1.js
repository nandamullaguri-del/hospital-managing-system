import React, { Component } from 'react';

class Counter extends Component {
  // 1. Define Variables (State)
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      status: "Active"
    };
  }

  // 2. Define Functions (Methods)
  incrementCount = () => {
    // We use setState to update variables so React knows to re-render the UI
    this.setState({
      count: this.state.count + 1
    });
  };

  // 3. Define the UI
  render() {
    return (
      <div style={{ padding: '20px', border: '1px solid #ccc' }}>
        <h2>Status: {this.state.status}</h2>
        <p>Current Count: {this.state.count}</p>
        
        {/* Triggering the function on click */}
        <button onClick={this.incrementCount}>
          Add 1
        </button>
      </div>
    );
  }
}

export default Counter;