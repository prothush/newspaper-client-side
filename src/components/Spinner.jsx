import React from 'react';

const Spinner = ({ type = 'spinner', size = 'md', color = 'primary' }) => {
  return (
    <span
      className={`loading loading-${type} loading-${size} text-${color}`}
      role="status"
    >
      <span className="sr-only">Loading...</span>
    </span>
  );
};

export default Spinner;