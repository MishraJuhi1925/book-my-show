import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TicketBookingApp from "./pages/TicketBookingApp";
import CheckoutPage from "./pages/CheckoutPage";
import PaymentPage from './components/PaymentPage';
import ThankYouPage from './components/ThankYouPage';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TicketBookingApp />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/thank-you" element={<ThankYouPage />} />
      </Routes>
    </Router>
  );
}

export default App;