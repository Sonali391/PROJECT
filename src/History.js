// src/History.js

import React from 'react';

const History = () => {
  // Example data for books read by the user
  const readingHistory = [
    { title: 'The Silent Patient', author: 'Alex Michaelides', date: '2024-12-18' },
    { title: 'Educated', author: 'Tara Westover', date: '2024-12-17' },
    { title: 'Where the Crawdads Sing', author: 'Delia Owens', date: '2024-12-16' },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>Books History</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Book Title</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Author</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Date Read</th>
          </tr>
        </thead>
        <tbody>
          {readingHistory.map((book, index) => (
            <tr key={index}>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{book.title}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{book.author}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{book.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default History;
