import React from 'react';

export const PlaceholderPage = ({ title, module }: { title: string; module: string }) => (
  <div className="p-6">
    <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
    <p className="mt-2 text-gray-600">Module: {module} (Coming soon)</p>
  </div>
);
