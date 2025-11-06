import React from 'react';
import PrintData from './PrintData';

const College = () => {
  const collegeData = [
    {
      name: "D Y Patil College",
      city: "Kolhapur",
      website: "www.dyp.com",
      student: [
        { name: "Vaishnavi Biranje", age: 21, email: "vaishnavi@gmail.com" },
        { name: "Srushti Chougle", age: 22, email: "schougle@gmail.com" },
        { name: "Bhakti Patil", age: 23, email: "bhakti@gmail.com" }
      ]
    },
    {
      name: "KIT College",
      city: "Kolhapur",
      website: "www.kit.com",
      student: [
        { name: "Vaidhi Biranje", age: 21, email: "vaish@gmail.com" },
        { name: "Surbhi Chougle", age: 22, email: "surbhi@gmail.com" },
        { name: "Rada Patil", age: 23, email: "radga@gmail.com" }
      ]
    },
    {
      name: "TKIT College",
      city: "Kolhapur",
      website: "www.tkit.com",
      student: [
        { name: "Vaishnavi Biranje", age: 21, email: "vaishnavi@gmail.com" },
        { name: "Srushti Mane", age: 22, email: "smnee@gmail.com" },
        { name: "Aditi Patil", age: 23, email: "Aditi@gmail.com" }
      ]
    }
  ];

  return (
    <div>
      <PrintData collegeData={collegeData} />
    </div>
  );
};

export default College;
