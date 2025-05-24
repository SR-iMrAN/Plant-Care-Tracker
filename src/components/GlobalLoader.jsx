import React from 'react';

const GlobalLoader = () => {
  return (
    <div className="fixed inset-0 bg-base-100 bg-opacity-60 z-[1000] flex items-center justify-center">
      <span className="loading loading-spinner loading-lg text-success"></span>
      <span className="loading loading-spinner loading-sm"></span>
      <h1>Loaading</h1>
    </div>
  );
};

export default GlobalLoader;