import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, Typography, Button, notification, Row, Col } from "antd";
import axios from "axios";

const { Title, Text } = Typography;

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { amount, customerDetails, userId, bookingIds } = location.state || {};
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!amount || !customerDetails || !userId) {
      notification.error({ message: "Invalid Payment Data" });
      navigate("/");
    }
  }, [amount, customerDetails, userId, navigate]);

  const handlePay = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:3001/payments/${userId}/initiate/sabpaisa`
      );

      if (res.data.success) {
        const { clientCode, encrypted, url } = res.data.data;

        // 🔹 create form and auto submit
        const form = document.createElement("form");
        form.action = url;
        form.method = "post";

        const encryptedInput = document.createElement("input");
        encryptedInput.type = "hidden";
        encryptedInput.name = "encData";
        encryptedInput.value = encrypted;
        form.appendChild(encryptedInput);

        const clientCodeInput = document.createElement("input");
        clientCodeInput.type = "hidden";
        clientCodeInput.name = "clientCode";
        clientCodeInput.value = clientCode;
        form.appendChild(clientCodeInput);

        document.body.appendChild(form);
        form.submit();
      } else {
        notification.error({ message: "Payment initiation failed!" });
      }
    } catch (err) {
      console.error(err);
      notification.error({ message: "Error initiating payment" });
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
