
// import React, { useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import { Card, Typography, Row, Col, Form, Input, Checkbox, Button, message } from "antd";
// import { createTicket } from "../api/ticketService"; 

// const { Title, Text } = Typography;

// const CustomerDetails = ({ form }) => {
//   const [agreed, setAgreed] = useState(false);
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [formData, setFormData] = useState(null);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleFormSubmit = async (values) => {
//     const { selectedTickets, ticketTypes, totalPrice, totalTickets, event } = location.state || {};
//     if (!selectedTickets || !event) {
//       alert("No ticket or event data found!");
//       return;
//     }

//     const bookingFee = Math.round(totalPrice * 0.08);
//     const bookingFeeBase = Math.round(bookingFee / 1.18);
//     const gstAmount = bookingFee - bookingFeeBase;
//     const finalTotal = totalPrice + bookingFee;

//     const apiData = {
//       customer: { firstName: values.firstName, lastName: values.lastName, email: values.email, mobile: values.mobile },
//       event,
//       tickets: ticketTypes
//         .filter(ticket => selectedTickets[ticket.key] && selectedTickets[ticket.key].count > 0)
//         .map(ticket => ({ type: ticket.title, price: ticket.price, quantity: selectedTickets[ticket.key].count })),
//       pricing: { subtotal: totalPrice, bookingFee, gst: gstAmount, totalAmount: finalTotal }
//     };

//     try {
//       setLoading(true);
//       const response = await createTicket(apiData); 
//       if (response.status === 200) {
//         message.success("Booking successful!");
//         setFormData({ ...apiData, bookingTimestamp: new Date().toISOString() });
//         setIsSubmitted(true);
//       } else {
//         message.error("Booking failed. Please try again.");
//       }
//     } catch (error) {
//       console.error("API Error:", error);
//       message.error("An error occurred while booking tickets.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleProceedToPayment = () => {
//     if (formData) {
//       navigate("/payment", { state: formData });
//     }
//   };

//   return (
//     <Card style={{ borderRadius: "12px", marginBottom: "24px" }}>
//       <Title level={4} style={{ marginBottom: "24px" }}>Customer Details</Title>
//       <Form form={form} layout="vertical" onFinish={handleFormSubmit}>
     
//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item name="firstName" label="First Name" rules={[{ required: true, message: "Please enter your first name" }]}>
//               <Input placeholder="Enter your first name" style={{ height: "48px", borderRadius: "8px" }} />
//             </Form.Item>
//           </Col>
//           <Col span={12}>
//             <Form.Item name="lastName" label="Last Name" rules={[{ required: true, message: "Please enter your last name" }]}>
//               <Input placeholder="Enter your last name" style={{ height: "48px", borderRadius: "8px" }} />
//             </Form.Item>
//           </Col>
//         </Row>

//         <Form.Item name="email" label="Email Address" rules={[{ required: true }, { type: "email" }]}>
//           <Input placeholder="Enter your email" style={{ height: "48px", borderRadius: "8px" }} />
//         </Form.Item>

//         <Form.Item name="mobile" label="Mobile Number" rules={[{ required: true }, { pattern: /^[0-9]{10}$/ }]}>
//           <Input placeholder="Enter your mobile number" style={{ height: "48px", borderRadius: "8px" }} maxLength={10} />
//         </Form.Item>

//         <Checkbox checked={agreed} onChange={e => setAgreed(e.target.checked)} style={{ marginBottom: "24px" }}>
//           <Text style={{ fontSize: "14px" }}>By proceeding, I express my consent to complete this transaction.</Text>
//         </Checkbox>

//         <Button type="primary" size="large" disabled={!agreed || loading} htmlType="submit" loading={loading} style={{ background: "#52c41a", borderColor: "#52c41a", borderRadius: "8px", height: "48px", width: "100%", fontSize: "16px", marginBottom: "16px" }}>
//           Submit Form (Save Data)
//         </Button>

//         {isSubmitted && (
//             <Button
//                 type="primary"
//                 size="large"
//                 style={{
//                 background: "#ff4757",
//                 borderColor: "#ff4757",
//                 borderRadius: "8px",
//                 height: "48px",
//                 width: "100%",
//                 fontSize: "16px"
//                 }}
//                 onClick={() => {
                
//                 const amountToPay = formData?.pricing?.totalAmount || 0;
//                navigate("/payment", {
//                 state: { amount: amountToPay,customerDetails: formData?.customer || {} }
//                 });
//                 }}
//             >
//                 Pay
//             </Button>
// )}

//       </Form>
//     </Card>
//   );
// };

// export default CustomerDetails;


import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Card, Typography, Row, Col, Form, Input, Checkbox, Button, message } from "antd";
import { createTicket } from "../api/ticketService"; 

const { Title, Text } = Typography;

const CustomerDetails = ({ form }) => {
  const [agreed, setAgreed] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleFormSubmit = async (values) => {
    const { selectedTickets, ticketTypes, totalPrice, event } = location.state || {};
    if (!selectedTickets || !event) {
      alert("No ticket or event data found!");
      return;
    }

    const bookingFee = Math.round(totalPrice * 0.08);
    const bookingFeeBase = Math.round(bookingFee / 1.18);
    const gstAmount = bookingFee - bookingFeeBase;
    const finalTotal = totalPrice + bookingFee;

    const apiData = {
      customer: { 
        firstName: values.firstName, 
        lastName: values.lastName, 
        email: values.email, 
        mobile: values.mobile 
      },
      event,
      tickets: ticketTypes
        .filter(ticket => selectedTickets[ticket.key] && selectedTickets[ticket.key].count > 0)
        .map(ticket => ({
          type: ticket.title, 
          price: ticket.price, 
          quantity: selectedTickets[ticket.key].count 
        })),
      pricing: { subtotal: totalPrice, bookingFee, gst: gstAmount, totalAmount: finalTotal }
    };

    try {
      setLoading(true);
      const response = await createTicket(apiData); 
      
      if (response.status === 200 && response.data.success) {
        message.success("Booking successful!");
        setFormData({
          ...apiData,
          userId: response.data.userId,         // 🔹 add userId
          bookingIds: response.data.bookingIds, // 🔹 add bookingIds
          bookingTimestamp: new Date().toISOString()
        });
        setIsSubmitted(true);
      } else {
        message.error("Booking failed. Please try again.");
      }
    } catch (error) {
      console.error("API Error:", error);
      message.error("An error occurred while booking tickets.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card style={{ borderRadius: "12px", marginBottom: "24px" }}>
      <Title level={4} style={{ marginBottom: "24px" }}>Customer Details</Title>
      <Form form={form} layout="vertical" onFinish={handleFormSubmit}>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item 
              name="firstName" 
              label="First Name" 
              rules={[{ required: true, message: "Please enter your first name" }]}
            >
              <Input placeholder="Enter your first name" style={{ height: "48px", borderRadius: "8px" }} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item 
              name="lastName" 
              label="Last Name" 
              rules={[{ required: true, message: "Please enter your last name" }]}
            >
              <Input placeholder="Enter your last name" style={{ height: "48px", borderRadius: "8px" }} />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item 
          name="email" 
          label="Email Address" 
          rules={[{ required: true }, { type: "email" }]}
        >
          <Input placeholder="Enter your email" style={{ height: "48px", borderRadius: "8px" }} />
        </Form.Item>

        <Form.Item 
          name="mobile" 
          label="Mobile Number" 
          rules={[{ required: true }, { pattern: /^[0-9]{10}$/ }]}
        >
          <Input placeholder="Enter your mobile number" style={{ height: "48px", borderRadius: "8px" }} maxLength={10} />
        </Form.Item>

        <Checkbox 
          checked={agreed} 
          onChange={e => setAgreed(e.target.checked)} 
          style={{ marginBottom: "24px" }}
        >
          <Text style={{ fontSize: "14px" }}>
            By proceeding, I express my consent to complete this transaction.
          </Text>
        </Checkbox>

        <Button 
          type="primary" 
          size="large" 
          disabled={!agreed || loading} 
          htmlType="submit" 
          loading={loading} 
          style={{ 
            background: "#52c41a", 
            borderColor: "#52c41a", 
            borderRadius: "8px", 
            height: "48px", 
            width: "100%", 
            fontSize: "16px", 
            marginBottom: "16px" 
          }}
        >
          Submit Form (Save Data)
        </Button>

        {isSubmitted && (
          <Button
            type="primary"
            size="large"
            style={{
              background: "#ff4757",
              borderColor: "#ff4757",
              borderRadius: "8px",
              height: "48px",
              width: "100%",
              fontSize: "16px"
            }}
            onClick={() => {
              const amountToPay = formData?.pricing?.totalAmount || 0;
              navigate("/payment", {
                state: { 
                  amount: amountToPay,
                  customerDetails: formData?.customer || {}, 
                  userId: formData?.userId || null, 
                  bookingIds: formData?.bookingIds || [] 
                }
              });
            }}
          >
            Pay
          </Button>
        )}
      </Form>
    </Card>
  );
};

export default CustomerDetails;
