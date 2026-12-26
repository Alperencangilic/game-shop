import React from 'react';

//download history table
const Downloads = (props) => {
  return (
    <div>
      <h3>Download history</h3>

      {props.downloads.length === 0 ? (
        <p>No downloads yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Game</th>
              <th>Download date</th>
            </tr>
          </thead>
          <tbody>
            {props.downloads.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>{new Date(item.dateEntered).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Downloads;
