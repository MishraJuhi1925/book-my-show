import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, Typography, Button, notification, Row, Col } from "antd";
import axios from "axios";

const { Title, Text } = Typography;

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { bookingId, amount, customerDetails, pricing } = location.state || {};
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!bookingId || !amount || !customerDetails) {
      notification.error({ message: "Invalid Payment Data", description: "Missing booking or customer details" });
      navigate("/");
    }
  }, [bookingId, amount, customerDetails, navigate]);

  const handlePay = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `http://localhost:3001/payments/${bookingId}/initiate/sabpaisa?amount=${amount}`
      );

      if (res.data.success) {
        const { clientCode, encrypted, url } = res.data.data;

        // Create form and submit to payment gateway
        const form = document.createElement("form");
        form.action = url;
        form.method = "post";

        // Encrypted data
        const encryptedInput = document.createElement("input");
        encryptedInput.type = "hidden";
        encryptedInput.name = "encData";
        encryptedInput.value = encrypted;
        form.appendChild(encryptedInput);

        // Client code
        const clientCodeInput = document.createElement("input");
        clientCodeInput.type = "hidden";
        clientCodeInput.name = "clientCode";
        clientCodeInput.value = clientCode;
        form.appendChild(clientCodeInput);

        // Submit form
        document.body.appendChild(form);
        form.submit();
      } else {
        notification.error({ 
          message: "Payment initiation failed!", 
          description: res.data.message || "Please try again" 
        });
      }
    } catch (err) {
      console.error("Payment Error:", err);
      notification.error({ 
        message: "Error initiating payment", 
        description: err.response?.data?.message || err.message 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f2f5", paddingTop: "80px" }}>
      <Row justify="center">
        <Col xs={22} sm={18} md={14} lg={10}>
          <Card
            style={{
              borderRadius: "12px",
              padding: "32px",
              boxShadow: "0 4px 25px rgba(0,0,0,0.1)",
              textAlign: "center",
              background: "#fff",
            }}
          >
            <Title level={3} style={{ marginBottom: "24px" }}>
              Complete Your Payment
            </Title>

            <Text style={{ display: "block", fontSize: "16px", marginBottom: "20px" }}>
              Customer: <strong>{customerDetails?.firstName} {customerDetails?.lastName}</strong>
              <br />
              Email: <strong>{customerDetails?.email}</strong>
              <br />
              Mobile: <strong>+91 {customerDetails?.mobile}</strong>
            </Text>

            <div style={{ marginBottom: "24px", padding: "16px", background: "#f6ffed", borderRadius: "8px", border: "1px solid #b7eb8f" }}>
              <Text strong style={{ fontSize: "16px" }}>Amount to Pay:</Text>
              <br />
              <Text style={{ fontSize: "20px", fontWeight: "500" }}>₹{amount}</Text>
            </div>

            <Button
              type="primary"
              size="large"
              loading={loading}
              onClick={handlePay}
              style={{ backgroundColor: "#52c41a", borderColor: "#52c41a", fontWeight: "500", width: "100%" }}
            >
              Pay via SabPaisa
            </Button>

            <Button
              type="default"
              style={{ marginTop: "16px", width: "100%" }}
              onClick={() => navigate("/")}
            >
              Cancel & Go Home
            </Button>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default PaymentPage;


// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { Card, Typography, Button, notification, Row, Col, Divider } from "antd";
// import axios from "axios";

// const { Title, Text } = Typography;

// const PaymentPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { bookingId, amount, customerDetails, pricing } = location.state || {};
//   const [loading, setLoading] = useState(false);

//   console.log('Payment Page Data:', { bookingId, amount, customerDetails, pricing });

//   useEffect(() => {
//     if (!bookingId || !amount || !customerDetails) {
//       notification.error({ message: "Invalid Payment Data", description: "Missing booking or customer details" });
//       navigate("/");
//     }
//   }, [bookingId, amount, customerDetails, navigate]);

//   const handlePay = async () => {
//     try {
//       setLoading(true);
//       console.log("Initiating payment for bookingId:", bookingId, "Amount:", amount);

//       // Call backend payment initiate API with booking ID and amount as query param
//       const res = await axios.get(
//         `http://localhost:3001/payments/${bookingId}/initiate/sabpaisa?amount=${amount}`
//       );

//       console.log("Payment initiate response:", res.data);

//       if (res.data.success) {
//         const { clientCode, encrypted, url } = res.data.data;

//         // Create form and submit to payment gateway
//         const form = document.createElement("form");
//         form.action = url;
//         form.method = "post";

//         // Encrypted data
//         const encryptedInput = document.createElement("input");
//         encryptedInput.type = "hidden";
//         encryptedInput.name = "encData";
//         encryptedInput.value = encrypted;
//         form.appendChild(encryptedInput);

//         // Client code
//         const clientCodeInput = document.createElement("input");
//         clientCodeInput.type = "hidden";
//         clientCodeInput.name = "clientCode";
//         clientCodeInput.value = clientCode;
//         form.appendChild(clientCodeInput);

//         // Submit form
//         document.body.appendChild(form);
//         form.submit();
//       } else {
//         notification.error({ 
//           message: "Payment initiation failed!", 
//           description: res.data.message || "Please try again" 
//         });
//       }
//     } catch (err) {
//       console.error("Payment Error:", err);
//       notification.error({ 
//         message: "Error initiating payment", 
//         description: err.response?.data?.message || err.message 
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ minHeight: "100vh", background: "#f0f2f5", paddingTop: "80px" }}>
//       <Row justify="center">
//         <Col xs={22} sm={18} md={14} lg={10}>
//           <Card
//             style={{
//               borderRadius: "12px",
//               padding: "32px",
//               boxShadow: "0 4px 25px rgba(0,0,0,0.1)",
//               textAlign: "center",
//               background: "#fff",
//             }}
//           >
//             <Title level={3} style={{ marginBottom: "24px", color: "#1890ff" }}>
//               Complete Your Payment
//             </Title>

//             {/* Customer Details */}
//             <div style={{ textAlign: "left", marginBottom: "24px" }}>
//               <Text strong style={{ fontSize: "16px", color: "#666" }}>Customer Details:</Text>
//               <div style={{ marginTop: "8px" }}>
//                 <Text style={{ display: "block", fontSize: "16px" }}>
//                   <strong>{customerDetails?.firstName} {customerDetails?.lastName}</strong>
//                 </Text>
//                 <Text style={{ display: "block", fontSize: "14px", color: "#666" }}>
//                   {customerDetails?.email}
//                 </Text>
//                 <Text style={{ display: "block", fontSize: "14px", color: "#666" }}>
//                   +91 {customerDetails?.mobile}
//                 </Text>
//               </div>
//             </div>

//             <Divider />

//             {/* Booking Details */}
//             <div style={{ textAlign: "left", marginBottom: "24px" }}>
//               <Text strong style={{ fontSize: "16px", color: "#666" }}>Booking ID:</Text>
//               <Text style={{ display: "block", fontSize: "16px", fontFamily: "monospace" }}>
//                 #{bookingId}
//               </Text>
//             </div>

//             {/* Price Breakdown */}
//             {pricing && (
//               <div style={{ 
//                 marginBottom: "24px", 
//                 padding: "16px", 
//                 background: "#f6ffed", 
//                 borderRadius: "8px", 
//                 border: "1px solid #b7eb8f",
//                 textAlign: "left"
//               }}>
//                 <Text strong style={{ fontSize: "16px", color: "#389e0d" }}>Price Breakdown:</Text>
//                 <div style={{ marginTop: "8px" }}>
//                   <div style={{ display: "flex", justifyContent: "space-between" }}>
//                     <Text>Subtotal:</Text>
//                     <Text>₹{pricing.subtotal?.toLocaleString()}</Text>
//                   </div>
//                   <div style={{ display: "flex", justifyContent: "space-between" }}>
//                     <Text>Booking Fee:</Text>
//                     <Text>₹{pricing.bookingFee?.toLocaleString()}</Text>
//                   </div>
//                   <div style={{ display: "flex", justifyContent: "space-between" }}>
//                     <Text>GST:</Text>
//                     <Text>₹{pricing.gst?.toLocaleString()}</Text>
//                   </div>
//                   <Divider style={{ margin: "8px 0" }} />
//                   <div style={{ display: "flex", justifyContent: "space-between" }}>
//                     <Text strong style={{ fontSize: "18px" }}>Total Amount:</Text>
//                     <Text strong style={{ fontSize: "18px", color: "#52c41a" }}>₹{amount?.toLocaleString()}</Text>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Payment Button */}
//             <Button
//               type="primary"
//               size="large"
//               loading={loading}
//               onClick={handlePay}
//               style={{ 
//                 backgroundColor: "#52c41a", 
//                 borderColor: "#52c41a", 
//                 fontWeight: "500", 
//                 width: "100%",
//                 height: "48px",
//                 fontSize: "16px"
//               }}
//             >
//               {loading ? "Redirecting to Payment Gateway..." : `Pay ₹${amount?.toLocaleString()}`}
//             </Button>

//             <Button
//               type="default"
//               style={{ marginTop: "16px", width: "100%", height: "48px" }}
//               onClick={() => navigate("/")}
//             >
//               Cancel & Go Home
//             </Button>

//             {/* Security Note */}
//             <div style={{ marginTop: "20px", padding: "12px", background: "#f0f9ff", borderRadius: "6px" }}>
//               <Text style={{ fontSize: "12px", color: "#0066cc" }}>
//                 🔒 Your payment is secured by SabPaisa Payment Gateway
//               </Text>
//             </div>
//           </Card>
//         </Col>
//       </Row>
//     </div>
//   );
// };

// export default PaymentPage;

// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { Card, Typography, Button, notification, Row, Col, Divider } from "antd";
// import axios from "axios";

// const { Title, Text } = Typography;

// const PaymentPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { bookingId, amount, customerDetails, pricing } = location.state || {};
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     if (!bookingId || !amount || !customerDetails) {
//       notification.error({ message: "Invalid Payment Data", description: "Missing booking or customer details" });
//       navigate("/");
//     }
//   }, [bookingId, amount, customerDetails, navigate]);

//   const handlePay = async () => {
//     try {
//       setLoading(true);

//       const res = await axios.get(
//         `http://localhost:3001/payments/${bookingId}/initiate/sabpaisa?amount=${amount}`
//       );

//       if (res.data.success) {
//         const { clientCode, encrypted, url } = res.data.data;

//         // Create form and submit to payment gateway
//         const form = document.createElement("form");
//         form.action = url;
//         form.method = "post";

//         // Encrypted data
//         const encryptedInput = document.createElement("input");
//         encryptedInput.type = "hidden";
//         encryptedInput.name = "encData";
//         encryptedInput.value = encrypted;
//         form.appendChild(encryptedInput);

//         // Client code
//         const clientCodeInput = document.createElement("input");
//         clientCodeInput.type = "hidden";
//         clientCodeInput.name = "clientCode";
//         clientCodeInput.value = clientCode;
//         form.appendChild(clientCodeInput);

//         // Submit form
//         document.body.appendChild(form);
//         form.submit();
//       } else {
//         notification.error({ 
//           message: "Payment initiation failed!", 
//           description: res.data.message || "Please try again" 
//         });
//       }
//     } catch (err) {
//       console.error("Payment Error:", err);
//       notification.error({ 
//         message: "Error initiating payment", 
//         description: err.response?.data?.message || err.message 
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ minHeight: "100vh", background: "#f0f2f5", paddingTop: "80px" }}>
//       <Row justify="center">
//         <Col xs={22} sm={18} md={14} lg={10}>
//           <Card
//             style={{
//               borderRadius: "12px",
//               padding: "32px",
//               boxShadow: "0 4px 25px rgba(0,0,0,0.1)",
//               textAlign: "center",
//               background: "#fff",
//             }}
//           >
//             <Title level={3} style={{ marginBottom: "24px", color: "#1890ff" }}>
//               Complete Your Payment
//             </Title>

//             {/* Customer Details */}
//             <div style={{ textAlign: "left", marginBottom: "24px" }}>
//               <Text strong style={{ fontSize: "16px", color: "#666" }}>Customer Details:</Text>
//               <div style={{ marginTop: "8px" }}>
//                 <Text style={{ display: "block", fontSize: "16px" }}>
//                   <strong>{customerDetails?.firstName} {customerDetails?.lastName}</strong>
//                 </Text>
//                 <Text style={{ display: "block", fontSize: "14px", color: "#666" }}>
//                   {customerDetails?.email}
//                 </Text>
//                 <Text style={{ display: "block", fontSize: "14px", color: "#666" }}>
//                   +91 {customerDetails?.mobile}
//                 </Text>
//               </div>
//             </div>

//             <Divider />

//             <div style={{ textAlign: "left", marginBottom: "24px" }}>
//               <Text strong style={{ fontSize: "16px", color: "#666" }}>Booking ID:</Text>
//               <Text style={{ display: "block", fontSize: "16px", fontFamily: "monospace" }}>
//                 #{bookingId}
//               </Text>
//             </div>

          
//             {pricing && (
//               <div style={{ 
//                 marginBottom: "24px", 
//                 padding: "16px", 
//                 background: "#f6ffed", 
//                 borderRadius: "8px", 
//                 border: "1px solid #b7eb8f",
//                 textAlign: "left"
//               }}>
//                 <Text strong style={{ fontSize: "16px", color: "#389e0d" }}>Price Breakdown:</Text>
//                 <div style={{ marginTop: "8px" }}>
//                   <div style={{ display: "flex", justifyContent: "space-between" }}>
//                     <Text>Subtotal:</Text>
//                     <Text>₹{pricing.subtotal?.toLocaleString()}</Text>
//                   </div>
//                   <div style={{ display: "flex", justifyContent: "space-between" }}>
//                     <Text>Booking Fee:</Text>
//                     <Text>₹{pricing.bookingFee?.toLocaleString()}</Text>
//                   </div>
//                   <div style={{ display: "flex", justifyContent: "space-between" }}>
//                     <Text>GST:</Text>
//                     <Text>₹{pricing.gst?.toLocaleString()}</Text>
//                   </div>
//                   <Divider style={{ margin: "8px 0" }} />
//                   <div style={{ display: "flex", justifyContent: "space-between" }}>
//                     <Text strong style={{ fontSize: "18px" }}>Total Amount:</Text>
//                     <Text strong style={{ fontSize: "18px", color: "#52c41a" }}>₹{amount?.toLocaleString()}</Text>
//                   </div>
//                 </div>
//               </div>
//             )}

            
//             <Button
//               type="primary"
//               size="large"
//               loading={loading}
//               onClick={handlePay}
//               style={{ 
//                 backgroundColor: "#52c41a", 
//                 borderColor: "#52c41a", 
//                 fontWeight: "500", 
//                 width: "100%",
//                 height: "48px",
//                 fontSize: "16px"
//               }}
//             >
//               {loading ? "Redirecting to Payment Gateway..." : `Pay ₹${amount?.toLocaleString()}`}
//             </Button>

//             <Button
//               type="default"
//               style={{ marginTop: "16px", width: "100%", height: "48px" }}
//               onClick={() => navigate("/")}
//             >
//               Cancel & Go Home
//             </Button>

//             <div style={{ marginTop: "20px", padding: "12px", background: "#f0f9ff", borderRadius: "6px" }}>
//               <Text style={{ fontSize: "12px", color: "#0066cc" }}>
//                 🔒 Your payment is secured by SabPaisa Payment Gateway
//               </Text>
//             </div>
//           </Card>
//         </Col>
//       </Row>
//     </div>
//   );
// };

// export default PaymentPage;