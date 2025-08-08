import React from 'react';
import { useOrder } from '../context/OrderContext';
import styles from '../styles/Order.module.css';

export default function Orders() {
  const { orders } = useOrder();

  // Sort orders by createdAt (newest first)
  const sortedOrders = [...orders].sort((a, b) => {
    const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt);
    const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt);
    return dateB - dateA;
  });

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>{!sortedOrders.length <= 0 ? "Your Orders":"No Order Found!"}</h1>
      {sortedOrders.map((order, orderIndex) => {
        const date = order.createdAt?.toDate
          ? order.createdAt.toDate().toLocaleString()
          : order.createdAt;

        const orderTotal = order.items.reduce(
          (total, item) => total + item.quantity * item.price.toFixed(2),
          0
        );

        return (
          <div key={orderIndex} className={styles.orderCard}>
            <p className={styles.orderDate}><strong>Order Date:</strong> {date}</p>
            <table className={styles.orderTable}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total Price</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, itemIndex) => (
                  <tr key={itemIndex}>
                    <td>{item.title}</td>
                    <td>₹{item.price.toFixed(2)}</td>
                    <td>{item.quantity}</td>
                    <td>₹{(item.quantity * item.price).toFixed(2)}</td>
                  </tr>
                ))}
                <tr className={styles.totalRow}>
                  <td colSpan="3"><strong>Order Total</strong></td>
                  <td><strong>₹{orderTotal.toFixed(2)}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
