import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center p-8">
      <h1 className="text-6xl font-bold text-gray-900">404</h1>
      <p className="mt-4 text-gray-600">Page not found</p>
      <Link to="/" className="mt-6 inline-block text-cargill-green hover:underline">
        Back to Dashboard
      </Link>
    </div>
  </div>
);
