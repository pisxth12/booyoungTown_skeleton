import React from 'react';

const EviromentParking = ({ setIsOption }) => {
  const data = [
    { Position: "IT", Role: "HR", Salary: 1200 }
  ];

  return (
    <div className="p-4">
      <table className="table-auto border-collapse border border-black w-full">
        <thead>
          <tr className="bg-gray-200">
            {Object.keys(data[0]).map((col) => (
              <th key={col} className="border border-black px-2 py-1 text-left">{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx} className="hover:bg-gray-100">
              {Object.keys(row).map((col) => (
                <td key={col} className="border border-black px-2 py-1">{row[col]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EviromentParking;
