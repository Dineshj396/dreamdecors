import React,{useState,useEffect} from 'react';
import {format} from 'date-fns';
import api from '../../utils/api';
import {toast} from 'react-toastify';
import Loading from '../../components/Loading';
import '../../styles/AdminManage.css';

const AdminOrders=()=>{
const[orders,setOrders]=useState([]);
const[loading,setLoading]=useState(true);
const[selectedOrder,setSelectedOrder]=useState(null);
const[updatingOrderId,setUpdatingOrderId]=useState(null);

useEffect(()=>{
fetchOrders();
},[]);

const fetchOrders=async()=>{
try{
const response=await api.get('/orders');
setOrders(response.data.data);
}catch(error){
toast.error('Error fetching orders');
}finally{
setLoading(false);
}
};

const handleStatusUpdate=async(orderId,newStatus)=>{
if(updatingOrderId)return;
try{
setUpdatingOrderId(orderId);
await api.put(`/orders/${orderId}/status`,{orderStatus:newStatus});
setOrders(orders=>orders.map(order=>
order._id===orderId?{...order,orderStatus:newStatus}:order
));
toast.success('Order status updated');
}catch(error){
toast.error('Error updating status');
}finally{
setUpdatingOrderId(null);
}
};

const handlePaymentUpdate=async(orderId,newStatus)=>{
if(updatingOrderId)return;
try{
setUpdatingOrderId(orderId);
await api.put(`/orders/${orderId}/payment`,{paymentStatus:newStatus});
setOrders(orders=>orders.map(order=>
order._id===orderId?{...order,paymentStatus:newStatus}:order
));
toast.success('Payment status updated');
}catch(error){
toast.error('Error updating payment status');
}finally{
setUpdatingOrderId(null);
}
};

if(loading)return<Loading/>;

return(
<>
<div className="admin-manage">
<div className="admin-header">
<h1>Manage Orders</h1>
</div>

<div className="table-responsive">
<table className="admin-table">
<thead>
<tr>
<th>Order ID</th>
<th>Customer</th>
<th>Date</th>
<th>Total</th>
<th>Order Status</th>
<th>Payment Status</th>
<th>Actions</th>
</tr>
</thead>
<tbody>
{orders.map(order=>(
<tr key={order._id}>
<td className="order-id">#{order._id.slice(-8).toUpperCase()}</td>
<td className="customer-info">
<div className="customer-name">{order.user?.name}</div>
<div className="customer-email">{order.user?.email}</div>
</td>
<td>{format(new Date(order.createdAt),'MMM dd, yyyy')}</td>
<td className="total-price">₹{order.totalPrice.toFixed(2)}</td>
<td>
<select
value={order.orderStatus}
onChange={(e)=>handleStatusUpdate(order._id,e.target.value)}
className={`status-badge status-${order.orderStatus}`}
disabled={updatingOrderId===order._id}
>
<option value="pending">Pending</option>
<option value="processing">Processing</option>
<option value="shipped">Shipped</option>
<option value="delivered">Delivered</option>
<option value="cancelled">Cancelled</option>
</select>
</td>
<td>
<select
value={order.paymentStatus}
onChange={(e)=>handlePaymentUpdate(order._id,e.target.value)}
className={`status-badge payment-${order.paymentStatus}`}
disabled={updatingOrderId===order._id}
>
<option value="pending">Pending</option>
<option value="completed">Completed</option>
<option value="failed">Failed</option>
</select>
</td>
<td>
<button className="btn btn-secondary" onClick={()=>setSelectedOrder(order)}>
View Details
</button>
</td>
</tr>
))}
</tbody>
</table>
</div>
</div>

{selectedOrder&&(
<div className="modal-overlay" onClick={()=>setSelectedOrder(null)}>
<div className="modal-content order-details" onClick={(e)=>e.stopPropagation()}>
<h2>Order Details</h2>

<div className="details-section">
<h3>Order Information</h3>
<p><strong>Order ID:</strong> #{selectedOrder._id.slice(-8).toUpperCase()}</p>
<p><strong>Date:</strong> {format(new Date(selectedOrder.createdAt),'MMM dd, yyyy HH:mm')}</p>
<p><strong>Payment Method:</strong> {selectedOrder.paymentMethod}</p>
</div>

<div className="details-section">
<h3>Customer Information</h3>
<p><strong>Name:</strong> {selectedOrder.user?.name}</p>
<p><strong>Email:</strong> {selectedOrder.user?.email}</p>
<p><strong>Phone:</strong> {selectedOrder.shippingAddress.phone}</p>
</div>

<div className="details-section">
<h3>Shipping Address</h3>
<p>{selectedOrder.shippingAddress.fullName}</p>
<p>{selectedOrder.shippingAddress.street}</p>
<p>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state}</p>
<p>{selectedOrder.shippingAddress.zipCode}, {selectedOrder.shippingAddress.country}</p>
</div>

<div className="details-section">
<h3>Order Items</h3>
{selectedOrder.orderItems.map((item,index)=>(
<div key={index} className="order-detail-item">
<img src={item.image||'/placeholder.svg'} alt={item.name}/>
<div>
<p><strong>{item.name}</strong></p>
<p>Type: {item.itemType}</p>
<p>Quantity: {item.quantity}</p>
<p>Price: ₹{item.price.toFixed(2)}</p>
</div>
</div>
))}
</div>

<div className="details-section">
<h3>Order Summary</h3>
<p><strong>Items Price:</strong> ₹{selectedOrder.itemsPrice.toFixed(2)}</p>
<p><strong>Tax:</strong> ₹{selectedOrder.taxPrice.toFixed(2)}</p>
<p><strong>Shipping:</strong> ₹{selectedOrder.shippingPrice.toFixed(2)}</p>
<p className="total"><strong>Total:</strong> ₹{selectedOrder.totalPrice.toFixed(2)}</p>
</div>

<button className="btn btn-primary" onClick={()=>setSelectedOrder(null)}>
Close
</button>
</div>
</div>
)}
</>
);
};

export default AdminOrders;