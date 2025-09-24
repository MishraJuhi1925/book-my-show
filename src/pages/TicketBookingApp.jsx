import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import HeaderBar from "../components/HeaderBar";
import Content from "../components/Content";
import BottomBar from "../components/BottomBar";

const TicketBookingApp = () => {
  const navigate = useNavigate();
  const [selectedTickets, setSelectedTickets] = useState({
    fanpit_early: { count: 1, price: 1499 },
    ga_buddy: { count: 0, price: 1599 },
    fanpit_buddy: { count: 0, price: 2499 },
    table_4pax: { count: 0, price: 20000 },
    vvip_lounge: { count: 0, price: 29999 },
  });

  const ticketTypes = [
    {
      key: "fanpit_early",
      title: "FANPIT EARLY BIRD",
      price: 1499,
      status: "Fast Filling",
      statusColor: "orange",
    },
    { key: "ga_buddy", title: "GA BUDDY PASS FOR 2", price: 1599, status: null },
    { key: "fanpit_buddy", title: "FANPIT BUDDY PASS FOR 2", price: 2499, status: null },
    { key: "table_4pax", title: "TABLE FOR 4 PAX", price: 20000, status: null },
    { key: "vvip_lounge", title: "VVIP LOUNGE - 5 PAX", price: 29999, status: null },
  ];

  const updateTicketCount = (ticketKey, newCount) => {
    if (newCount >= 0) {
      setSelectedTickets((prev) => ({
        ...prev,
        [ticketKey]: {
          ...prev[ticketKey],
          count: newCount,
        },
      }));
    }
  };

  const getTotalPrice = () =>
    Object.values(selectedTickets).reduce(
      (total, ticket) => total + ticket.count * ticket.price,
      0
    );

  const event = {
  name: "Sachet-Parampara Live Concert - Delhi",
  date: "2025-09-28",
  time: "7:00:00",
  venue: "Major Dhyanchand National Stadium, Delhi"
};


  const getTotalTickets = () =>
    Object.values(selectedTickets).reduce((total, ticket) => total + ticket.count, 0);

  const handleProceed = () => {
    navigate("/checkout", {
      state: {
        selectedTickets,
        ticketTypes,
        totalPrice: getTotalPrice(),
        totalTickets: getTotalTickets(),
        event
      },
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        overflow: "auto",
      }}
    >
      <HeaderBar />
      <Content
        ticketTypes={ticketTypes}
        selectedTickets={selectedTickets}
        updateTicketCount={updateTicketCount}
      />
      <BottomBar
        getTotalPrice={getTotalPrice}
        getTotalTickets={getTotalTickets}
        handleProceed={handleProceed}
      />
    </div>
  );
};

export default TicketBookingApp;
