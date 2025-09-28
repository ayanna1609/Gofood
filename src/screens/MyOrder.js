import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MyOrder() {
  const [orderData, setOrderData] = useState([]);

  const fetchMyOrder = async () => {
    const email = localStorage.getItem('userEmail');
    if (!email) return;

    try {
      const res = await fetch("http://localhost:5000/api/auth/myOrderData", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setOrderData(data.orderData || []);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    }
  };

  useEffect(() => {
    fetchMyOrder();
  }, []);

  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="row">
          {orderData.length === 0 ? (
            <div className="text-center mt-5 fs-3">No Orders Yet!</div>
          ) : (
            orderData.map((order, idx) => (
              <div key={idx} className="mb-4">
                <h5 className="mt-4">{new Date(order.order_date).toLocaleString()}</h5>
                <hr />
                <div className="row">
                  {order.order_data.map((item, i) => (
                    <div key={i} className="col-12 col-md-6 col-lg-3 mb-3">
                      <div className="card" style={{ width: "16rem", maxHeight: "360px" }}>
                        <img
                          src={item.img}
                          className="card-img-top"
                          alt={item.name}
                          style={{ height: "120px", objectFit: "cover" }}
                        />
                        <div className="card-body">
                          <h5 className="card-title">{item.name}</h5>
                          <div className="d-flex justify-content-between">
                            <span>{item.qty}</span>
                            <span>{item.size}</span>
                            <span>₹{item.price}/-</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
