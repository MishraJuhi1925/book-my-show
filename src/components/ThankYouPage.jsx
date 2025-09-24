import { useLocation, useNavigate } from "react-router-dom";
import { Card, Typography, Result, Row, Col, Button, Alert } from "antd";
import { CheckCircleOutlined, CloseCircleOutlined, HomeOutlined } from "@ant-design/icons";
import HeaderBar from "../components/HeaderBar";

const { Title, Text } = Typography;

const ThankYouPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Parse query params or state
  const params = new URLSearchParams(location.search);
  const transactionId = params.get("transactionId") || location.state?.transactionId;
  const bookingId = params.get("bookingId") || location.state?.bookingId;
  const amount = params.get("amount") || location.state?.totalAmount;
  const status = params.get("status") || location.state?.status;
  const method = params.get("method") || location.state?.paymentMethod;
  const email = params.get("email") || location.state?.customerDetails?.email;
  const mobile = params.get("mobile") || location.state?.customerDetails?.mobile;
  const customerDetails = location.state?.customerDetails;

  const isSuccess = status === "paid";
  const failureReason = location.state?.failureReason || "Payment could not be processed";

  // Failure messages
  const getFailureMessage = (reason) => {
    const messages = {
      "insufficient_funds": "Insufficient funds in your account. Please check your balance and try again.",
      "card_declined": "Your card was declined. Please try another method.",
      "network_error": "Network issue. Check your connection and try again.",
      "bank_error": "Technical error from bank. Try after some time.",
      "otp_failed": "OTP verification failed. Please retry.",
      "timeout": "Payment session timed out. Please retry.",
      "default": "Payment could not be processed due to technical issues."
    };
    return messages[reason] || messages.default;
  };

  const handleRetryPayment = () => {
    navigate("/payment", {
      state: {
        customerDetails,
        totalAmount: amount,
        retry: true
      }
    });
  };

  if (!transactionId) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        Ooops! Invalid Payment. <Button type="primary" onClick={() => navigate("/")}>Go Home</Button>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f0f2f5" }}>
      <HeaderBar />
      <div style={{ paddingTop: "80px", paddingBottom: "50px" }}>
        <div style={{ display: "flex", justifyContent: "center", padding: "0 24px" }}>
          <div style={{ width: "100%", maxWidth: "800px" }}>

            <Card style={{ borderRadius: "12px", textAlign: "center", marginBottom: "24px" }}>
              <Result
                icon={isSuccess ? 
                      <CheckCircleOutlined style={{ color: "#52c41a", fontSize: "72px" }} /> : 
                      <CloseCircleOutlined style={{ color: "#ff4d4f", fontSize: "72px" }} />}
                title={<Title level={2} style={{ color: isSuccess ? "#52c41a" : "#ff4d4f" }}>
                        Payment {isSuccess ? "Successful!" : "Failed!"}
                       </Title>}
                subTitle={
                  <Text style={{ fontSize: "16px", color: "#595959" }}>
                    {isSuccess ? "Your payment has been processed successfully." : getFailureMessage(failureReason)}
                  </Text>
                }
              />

              {!isSuccess && (
                <Alert
                  message="No amount has been deducted from your account."
                  type="info"
                  showIcon
                  style={{ marginTop: "24px", textAlign: "left", background: "#e6f7ff", border: "1px solid #91d5ff" }}
                />
              )}

              <div style={{ marginTop: "24px", padding: "16px", background: isSuccess ? "#f6ffed" : "#fff2f0", borderRadius: "8px", border: `1px solid ${isSuccess ? "#b7eb8f" : "#ffccc7"}` }}>
                <Row gutter={[16, 16]}>
                  <Col span={12}>
                    <Text strong style={{ color: isSuccess ? "#389e0d" : "#cf1322" }}>Transaction ID</Text>
                    <br />
                    <Text style={{ fontFamily: "monospace", fontSize: "16px" }}>{transactionId}</Text>
                  </Col>
                  <Col span={12}>
                    <Text strong style={{ color: isSuccess ? "#389e0d" : "#cf1322" }}>Booking ID</Text>
                    <br />
                    <Text style={{ fontFamily: "monospace", fontSize: "16px" }}>{bookingId}</Text>
                  </Col>
                  <Col span={12}>
                    <Text strong style={{ color: isSuccess ? "#389e0d" : "#cf1322" }}>Amount</Text>
                    <br />
                    <Text style={{ fontSize: "16px" }}>₹{amount}</Text>
                  </Col>
                  <Col span={12}>
                    <Text strong style={{ color: isSuccess ? "#389e0d" : "#cf1322" }}>Payment Method</Text>
                    <br />
                    <Text style={{ fontSize: "16px", textTransform: "capitalize" }}>{method}</Text>
                  </Col>
                  <Col span={12}>
                    <Text strong style={{ color: isSuccess ? "#389e0d" : "#cf1322" }}>Email</Text>
                    <br />
                    <Text style={{ fontSize: "16px" }}>{email}</Text>
                  </Col>
                  <Col span={12}>
                    <Text strong style={{ color: isSuccess ? "#389e0d" : "#cf1322" }}>Mobile</Text>
                    <br />
                    <Text style={{ fontSize: "16px" }}>+91 {mobile}</Text>
                  </Col>
                </Row>
              </div>

              <div style={{ marginTop: 24 }}>
                <Button type="primary" icon={<HomeOutlined />} onClick={() => navigate("/")} style={{ marginRight: 12 }}>
                  Back to Home
                </Button>
                {!isSuccess && (
                  <Button onClick={handleRetryPayment}>Retry Payment</Button>
                )}
              </div>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYouPage;
