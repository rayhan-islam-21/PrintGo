import { useEffect, useState } from "react";
import axios from "axios";

export default function ShopDashboard() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/orders").then((res) => {
      setOrders(res.data);
    });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Shop Orders</h1>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th>ID</th>
            <th>File</th>
            <th>Pages</th>
            <th>Price</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-t">
              <td>{o.id}</td>
              <td>{o.filename}</td>
              <td>{o.pages || 5}</td>
              <td>{o.price || 50} BDT</td>
             <td>
  <button
    onClick={() => {
      const printWindow = window.open("", "_blank");
      const fileUrl = `http://localhost:5000/api/orders/${o.id}/print`;

      const ext = o.filename.split(".").pop().toLowerCase();

      if (ext === "pdf") {
        // PDF: embed in iframe
        printWindow.document.write(`
          <html>
            <body style="margin:0">
              <iframe src="${fileUrl}" style="width:100%; height:100vh;" frameborder="0" onload="this.contentWindow.focus();this.contentWindow.print();"></iframe>
            </body>
          </html>
        `);
        printWindow.document.close();
      } else {
        // Image: use img tag
        const img = new Image();
        img.src = fileUrl;
        img.onload = () => {
          printWindow.document.write(`
            <html>
              <body style="margin:0;text-align:center;">
                <img src="${img.src}" style="max-width:100%;"/>
              </body>
            </html>
          `);
          printWindow.document.close();
          printWindow.focus();
          printWindow.print();
        };
      }
    }}
    className="px-3 py-1 bg-indigo-600 text-white rounded"
  >
    Print
  </button>
</td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
