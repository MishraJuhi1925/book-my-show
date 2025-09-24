import { useLocation, useNavigate } from "react-router-dom";
import { Steps, Form } from "antd"; 
import HeaderBar from "../components/HeaderBar";
import CustomerDetails from "../components/CustomerDetails";
import TicketSummary from "../components/TicketSummary";

const { Step } = Steps;

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const { selectedTickets, ticketTypes, totalPrice, totalTickets,event  } = location.state || {};
    console.log("Event in CheckoutPage:", event);
  if (!selectedTickets) {
    navigate("/");
    return null;
  }

  const getBookingFee = () => Math.round(totalPrice * 0.08);

  const getBasePrice = () => {
    const bookingFee = getBookingFee();
    return Math.round(bookingFee / 1.18);
  };

  const getGSTAmount = () => {
    const basePrice = getBasePrice();
    return Math.round(basePrice * 0.18);
  };

  const getFinalTotal = () => totalPrice + getBookingFee();
  
  const getSelectedTicketsForSummary = () =>
    ticketTypes
      .filter((ticket) => selectedTickets[ticket.key].count > 0)
      .map((ticket) => ({
        type: ticket.title,
        price: ticket.price,
        count: selectedTickets[ticket.key].count,
      }));


  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <HeaderBar />
      <div style={{ paddingTop: "80px" }}>
    
        <div
          style={{
            padding: "24px",
            display: "flex",
            justifyContent: "center",
            minHeight: "calc(100vh - 200px)",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "1200px",
              display: "flex",
              gap: "24px",
            }}
          >
            <div style={{ flex: 2 }}>
              <CustomerDetails form={form}   event={event}/>
            </div>

            <div style={{ flex: 1 }}>
              <TicketSummary
                totalTickets={totalTickets}
                totalPrice={totalPrice}
                getBookingFee={getBookingFee}
                getFinalTotal={getFinalTotal}
                getSelectedTicketsForSummary={getSelectedTicketsForSummary}
                getBasePrice={getBasePrice}
                getGSTAmount={getGSTAmount}
                event={event}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;