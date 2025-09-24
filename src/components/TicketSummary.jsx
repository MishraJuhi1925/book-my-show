// import { Card, Typography, Divider, Row, Col, Select, Form } from "antd";
// const { Text } = Typography;
// const { Option } = Select;

// const TicketSummary = ({ 
//   totalTickets, 
//   totalPrice, 
//   getBookingFee, 
//   getFinalTotal, 
//   getSelectedTicketsForSummary,
//   getBasePrice,
//   getGSTAmount
// }) => {
//   return (
//     <Card style={{ borderRadius: "12px", position: "sticky", top: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
   
//       <div style={{ marginBottom: "24px" }}>
//         <Text strong style={{ fontSize: "18px", color: "#000" }}>
//           Sachet-Parampara Live Concert - Delhi
//         </Text>
//         <div style={{ marginTop: "8px" }}>
//           <Text style={{ fontSize: "14px", color: "#666" }}>
//             {totalTickets} Ticket{totalTickets !== 1 ? "s" : ""}
//           </Text>
//         </div>
//       </div>

//       <div style={{ marginBottom: "24px" }}>
//         <Text strong style={{ fontSize: "16px" }}>
//           Sun, 28 Sep, 2025
//         </Text>
//         <br />
//         <Text style={{ fontSize: "16px" }}>07:00 PM</Text>
        
//         <div style={{ marginTop: "16px" }}>
//           <Text strong style={{ fontSize: "14px", color: "#666" }}>
//             Venue
//           </Text>
//           <br />
//           <Text style={{ fontSize: "14px" }}>
//             Major Dhyanchand National Stadium: Delhi
//           </Text>
//         </div>
//       </div>

//       {/* Ticket Details */}
//       <div style={{ marginBottom: "24px" }}>
//         {getSelectedTicketsForSummary().map((ticket, index) => (
//           <div key={index} style={{ marginBottom: "8px" }}>
//             <Text style={{ fontSize: "14px" }}>
//               GA BUDDY PASS FOR 2(₹{ticket.price.toLocaleString()}): {ticket.count} ticket(s)
//             </Text>
//           </div>
//         ))}
//       </div>

//       {/* Pricing Breakdown */}
//       <div style={{ marginBottom: "16px" }}>
//         <Row justify="space-between">
//           <Col>
//             <Text>Sub-total</Text>
//           </Col>
//           <Col>
//             <Text strong>₹{totalPrice.toLocaleString()}</Text>
//           </Col>
//         </Row>
//       </div>

    
//       <div style={{ marginBottom: "16px" }}>
//         <Row justify="space-between">
//           <Col>
//             <Text>Booking Fee</Text>
//           </Col>
//           <Col>
//             <Text strong>₹{getBookingFee().toLocaleString()}</Text>
//           </Col>
//         </Row>
        
//         {/* Base Price */}
//         <div style={{ marginLeft: "16px", marginTop: "8px" }}>
//           <Row justify="space-between">
//             <Col>
//               <Text style={{ fontSize: "12px", color: "#666" }}>Base Price</Text>
//             </Col>
//             <Col>
//               <Text style={{ fontSize: "12px", color: "#666" }}>₹{getBasePrice().toLocaleString()}</Text>
//             </Col>
//           </Row>
//         </div>
        
//         {/* GST */}
//         <div style={{ marginLeft: "16px", marginTop: "4px" }}>
//           <Row justify="space-between">
//             <Col>
//               <Text style={{ fontSize: "12px", color: "#666" }}>Integrated GST (IGST) @ 18%</Text>
//             </Col>
//             <Col>
//               <Text style={{ fontSize: "12px", color: "#666" }}>₹{getGSTAmount().toLocaleString()}</Text>
//             </Col>
//           </Row>
//         </div>
//       </div>

//       <Divider />

//       {/* Total Amount */}
//       <div style={{ marginBottom: "24px" }}>
//         <Row justify="space-between">
//           <Col>
//             <Text strong style={{ fontSize: "18px" }}>
//               Total Amount
//             </Text>
//           </Col>
//           <Col>
//             <Text strong style={{ fontSize: "18px" }}>
//               ₹{getFinalTotal().toLocaleString()}
//             </Text>
//           </Col>
//         </Row>
//       </div>

     
//       <div style={{ marginTop: "16px", padding: "12px", backgroundColor: "#f5f5f5", borderRadius: "8px" }}>
//         <Text style={{ fontSize: "12px", color: "#666", lineHeight: "1.4" }}>
//           ⓘ By proceeding, I express my consent to complete this transaction.
//         </Text>
//       </div>
//     </Card>
//   );
// };

// export default TicketSummary;
import { Card, Typography, Divider, Row, Col } from "antd";
const { Text } = Typography;

const TicketSummary = ({ 
  totalTickets, 
  totalPrice, 
  getBookingFee, 
  getFinalTotal, 
  getSelectedTicketsForSummary,
  getBasePrice,
  getGSTAmount,
  event   // 👈 yaha event ka prop le rahe hain
}) => {
  return (
    <Card 
      style={{ 
        borderRadius: "12px", 
        position: "sticky", 
        top: "24px", 
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)" 
      }}
    >
      {/* Event Name + Ticket Count */}
      <div style={{ marginBottom: "24px" }}>
        <Text strong style={{ fontSize: "18px", color: "#000" }}>
          {event?.name}
        </Text>
        <div style={{ marginTop: "8px" }}>
          <Text style={{ fontSize: "14px", color: "#666" }}>
            {totalTickets} Ticket{totalTickets !== 1 ? "s" : ""}
          </Text>
        </div>
      </div>

      {/* Event Date, Time, Venue */}
      <div style={{ marginBottom: "24px" }}>
        <Text strong style={{ fontSize: "16px" }}>
          {new Date(event?.date).toDateString()}
        </Text>
        <br />
        <Text style={{ fontSize: "16px" }}>
          {event?.time}
        </Text>
        
        <div style={{ marginTop: "16px" }}>
          <Text strong style={{ fontSize: "14px", color: "#666" }}>
            Venue
          </Text>
          <br />
          <Text style={{ fontSize: "14px" }}>
            {event?.venue}
          </Text>
        </div>
      </div>

      {/* Ticket Details */}
      <div style={{ marginBottom: "24px" }}>
        {getSelectedTicketsForSummary().map((ticket, index) => (
          <div key={index} style={{ marginBottom: "8px" }}>
            <Text style={{ fontSize: "14px" }}>
              {ticket.type} (₹{ticket.price.toLocaleString()}): {ticket.count} ticket(s)
            </Text>
          </div>
        ))}
      </div>

      {/* Pricing Breakdown */}
      <div style={{ marginBottom: "16px" }}>
        <Row justify="space-between">
          <Col><Text>Sub-total</Text></Col>
          <Col><Text strong>₹{totalPrice.toLocaleString()}</Text></Col>
        </Row>
      </div>

      <div style={{ marginBottom: "16px" }}>
        <Row justify="space-between">
          <Col><Text>Booking Fee</Text></Col>
          <Col><Text strong>₹{getBookingFee().toLocaleString()}</Text></Col>
        </Row>
        
        {/* Base Price */}
        <div style={{ marginLeft: "16px", marginTop: "8px" }}>
          <Row justify="space-between">
            <Col><Text style={{ fontSize: "12px", color: "#666" }}>Base Price</Text></Col>
            <Col><Text style={{ fontSize: "12px", color: "#666" }}>₹{getBasePrice().toLocaleString()}</Text></Col>
          </Row>
        </div>
        
        {/* GST */}
        <div style={{ marginLeft: "16px", marginTop: "4px" }}>
          <Row justify="space-between">
            <Col><Text style={{ fontSize: "12px", color: "#666" }}>Integrated GST (IGST) @ 18%</Text></Col>
            <Col><Text style={{ fontSize: "12px", color: "#666" }}>₹{getGSTAmount().toLocaleString()}</Text></Col>
          </Row>
        </div>
      </div>

      <Divider />

      {/* Total Amount */}
      <div style={{ marginBottom: "24px" }}>
        <Row justify="space-between">
          <Col><Text strong style={{ fontSize: "18px" }}>Total Amount</Text></Col>
          <Col><Text strong style={{ fontSize: "18px" }}>₹{getFinalTotal().toLocaleString()}</Text></Col>
        </Row>
      </div>

      <div style={{ marginTop: "16px", padding: "12px", backgroundColor: "#f5f5f5", borderRadius: "8px" }}>
        <Text style={{ fontSize: "12px", color: "#666", lineHeight: "1.4" }}>
          ⓘ By proceeding, I express my consent to complete this transaction.
        </Text>
      </div>
    </Card>
  );
};

export default TicketSummary;
