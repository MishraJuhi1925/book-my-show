import React from "react";
import { Button, Row, Col, Space, Typography } from "antd";

const { Text } = Typography;

const BottomBar = ({ getTotalPrice, getTotalTickets, handleProceed }) => {
  return (
    <div
      style={{
        background: "#fff",
        padding: "16px 24px",
        boxShadow: "0 -2px 8px rgba(0,0,0,0.1)",
        position: "fixed",
        bottom: 0,
        width: "100%",
        zIndex: 1000,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Row
        justify="space-between"
        align="middle"
        style={{ maxWidth: "500px", width: "100%" }}
      >
        <Col>
          <Space direction="vertical" size={0}>
            <Text style={{ fontSize: "18px", fontWeight: "bold" }}>
              ₹{getTotalPrice().toLocaleString()}
            </Text>
            <Text type="secondary">
              {getTotalTickets()} Ticket{getTotalTickets() !== 1 ? "s" : ""}
            </Text>
          </Space>
        </Col>
        <Col>
          <Button
            type="primary"
            size="large"
            disabled={getTotalTickets() === 0}
            onClick={handleProceed}
            style={{
              background: "#ff4757",
              borderColor: "#ff4757",
              borderRadius: "8px",
              height: "48px",
              paddingLeft: "32px",
              paddingRight: "32px",
              fontSize: "16px",
            }}
          >
            Proceed
          </Button>
        </Col>
      </Row>
    </div>
  );
};

export default BottomBar;
