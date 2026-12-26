import React from 'react';

//system requirements table
const Requirements = (props) => {
  const game = props.game;

  return (
    <div>
      <h3>System Requirements (Minimum)</h3>
      <table>
        <tbody>
          <tr>
            <th>Operating system</th>
            <td>{game.os ? game.os : '-'}</td>
          </tr>
          <tr>
            <th>Processor</th>
            <td>{game.cpu ? game.cpu : '-'}</td>
          </tr>
          <tr>
            <th>Graphics</th>
            <td>{game.gpu ? game.gpu : '-'}</td>
          </tr>
          <tr>
            <th>Memory</th>
            <td>{game.ram ? game.ram : '-'}</td>
          </tr>
          <tr>
            <th>Storage</th>
            <td>{game.storage ? game.storage : '-'}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Requirements;
