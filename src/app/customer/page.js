import styles from "./script.module.css";

export default function Customer() {
  const customers = [
    {
      No: 1,
      Name: "John Doe",
      Email: "john@gmail.com",
      Number: "+1 4727744",
      Address: "123 Main Street",
      State: "California, USA",
      PaymentMode: "Credit Card",
    },
    {
      No: 2,
      Name: "Sarah Smith",
      Email: "sarah@gmail.com",
      Number: "+1 5839201",
      Address: "456 Elm Street",
      State: "Texas, USA",
      PaymentMode: "Debit Card",
    },
    {
      No: 3,
      Name: "Michael Brown",
      Email: "michael@gmail.com",
      Number: "+1 9832014",
      Address: "789 Oak Avenue",
      State: "Florida, USA",
      PaymentMode: "UPI",
    },
    {
      No: 4,
      Name: "Emma Wilson",
      Email: "emma@gmail.com",
      Number: "+1 7392018",
      Address: "321 Pine Road",
      State: "New York, USA",
      PaymentMode: "UPI",
    },
    {
      No: 5,
      Name: "Niharika Sharma",
      Email: "nikii@gmail.com",
      Number: "+1 37538578",
      Address: "A-23 modern Road",
      State: "Jaipur",
      PaymentMode: "UPI",
    },
    {
      No: 6,
      Name: "Rohan Shetty",
      Email: "rohan@gmail.com",
      Number: "+91 358395930",
      Address: "B-block Purani Delhi",
      State: "Delhi",
      PaymentMode: "Cash",
    },
    {
      No: 7,
      Name: "Suman Kumari",
      Email: "suman@gmail.com",
      Number: "+91 694572829",
      Address: "325 GP Road",
      State: "Amritsar",
      PaymentMode: "Credit",
    },
    {
      No: 8,
      Name: "Boby Biswal",
      Email: "boby@gmail.com",
      Number: "+91 827482940",
      Address: "A-19 Shiv Park",
      State: "Delhi",
      PaymentMode: "Debit",
    },
    {
      No: 9,
      Name: "Sareena Biswal",
      Email: "sareena@gmail.com",
      Number: "+1 732847391",
      Address: "243 Pine Road",
      State: "New York, USA",
      PaymentMode: "UPI",
    },
    {
      No: 10,
      Name: "Sanya Patel",
      Email: "sanya@gmail.com",
      Number: "+91 9827392018",
      Address: "12 Main Road",
      State: "Kerala",
      PaymentMode: "Cash",
    },
    {
      No: 11,
      Name: "Shiva Singh",
      Email: "shiva@gmail.com",
      Number: "+91 862692018",
      Address: "321 Mall Road",
      State: "Kashmir",
      PaymentMode: "UPI",
    },
    {
      No: 12,
      Name: "Katrina Wilson",
      Email: "katrina@gmail.com",
      Number: "+1 798392018",
      Address: "B-234 street Road",
      State: "Canada",
      PaymentMode: "Cash",
    },
    {
      No: 13,
      Name: "Rohit Sharma",
      Email: "rohit@gmail.com",
      Number: "+91 927392018",
      Address: "F-23 Shiv Vihar",
      State: "UP",
      PaymentMode: "Credit",
    },
    {
      No: 14,
      Name: "Shivangi Kapoor",
      Email: "shivangi@gmail.com",
      Number: "+91 7692392018",
      Address: "A-24 New Colony",
      State: "Panipat",
      PaymentMode: "Debit",
    },
    {
      No: 15,
      Name: "Tanya Able",
      Email: "tanya@gmail.com",
      Number: "+91 83812018",
      Address: "S-78 Green Park",
      State: "Shimla",
      PaymentMode: "Cash",
    },
    {
      No: 16,
      Name: "Arohi Sharma",
      Email: "arohi@gmail.com",
      Number: "+1 61732018",
      Address: "F-45 Ventire Colony",
      State: "USA",
      PaymentMode: "UPI",
    },
    {
      No: 17,
      Name: "Vivan Singh",
      Email: "vivan@gmail.com",
      Number: "+91 895722018",
      Address: "321 New Colony ",
      State: "Amritsar",
      PaymentMode: "Cash",
    },
    {
      No: 18,
      Name: "Anamika Parikh",
      Email: "anamikaemma@gmail.com",
      Number: "+91 87281830",
      Address: "234 Malviya Nagar",
      State:"Hyderabad",
      PaymentMode: "Credit",
    },
    {
      No: 19,
      Name: "Dev Kumar",
      Email: "dev@gmail.com",
      Number: "+91 8977392018",
      Address: "32 CP Road",
      State: "Noida",
      PaymentMode: "Debit",
    },
    {
      No: 20,
      Name: "Enna Wilson",
      Email: "enna@gmail.com",
      Number: "+1 739982018",
      Address: "321 Street Road",
      State: "New York, USA",
      PaymentMode: "Cash",
    },
  ];

  return (
    <div className={styles.container}>
      <h1>Customer Details</h1>
      <table className={styles.table}>
        <thead className={styles.tablehead}>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Number</th>
            <th>Address</th>
            <th>State</th>
            <th>Payment Mode</th>
          </tr>
        </thead>
        <tbody className={styles.tbody}>
          {customers.map((item, index) => (
            <tr key={index}>
              <td>{item.No}</td>
              <td>{item.Name}</td>
              <td>{item.Email}</td>
              <td>{item.Number}</td>
              <td>{item.Address}</td>
              <td>{item.State}</td>
              <td>{item.PaymentMode}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}