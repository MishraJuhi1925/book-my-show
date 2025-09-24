import {
  Card,
  Typography,
  Space,
  Steps,
  Row,
  Col,
  Tag,
  Button,
} from "antd";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";

const { Text } = Typography;
const { Step } = Steps;

const Content = ({ ticketTypes, selectedTickets, updateTicketCount }) => {
  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "80px",
        paddingBottom: "120px",
        minHeight: "calc(100vh - 80px)",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        {/* Steps */}
        <Steps current={0} style={{ margin: "0 -8px" }}>
          <Step title="Ticket" />
          <Step title="Review & Proceed to Pay" />
        </Steps>

        {/* Ticket Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {ticketTypes.map((ticket) => (
            <Card
              key={ticket.key}
              style={{
                borderRadius: "12px",
                border:
                  selectedTickets[ticket.key].count > 0
                    ? "2px solid #ff4757"
                    : "1px solid #e8e8e8",
                width: "100%",
              }}
              bodyStyle={{ padding: "16px" }}
            >
              <Row justify="space-between" align="middle">
                <Col span={14}>
                  <Space direction="vertical" size={4}>
                    <Text strong style={{ fontSize: "16px" }}>
                      {ticket.title}
                    </Text>
                    <Space>
                      <Text style={{ fontSize: "16px", fontWeight: "bold" }}>
                        ₹{ticket.price.toLocaleString()}
                      </Text>
                      {ticket.status && (
                        <Tag color={ticket.statusColor}>{ticket.status}</Tag>
                      )}
                    </Space>
                  </Space>
                </Col>
                <Col
                  span={10}
                  style={{ display: "flex", justifyContent: "flex-end" }}
                >
                  {selectedTickets[ticket.key].count > 0 ? (
                    <Space align="center">
                      <Button
                        type="text"
                        icon={<MinusOutlined />}
                        onClick={() =>
                          updateTicketCount(
                            ticket.key,
                            selectedTickets[ticket.key].count - 1
                          )
                        }
                        style={{
                          border: "1px solid #ff4757",
                          color: "#ff4757",
                          borderRadius: "50%",
                          width: "32px",
                          height: "32px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      />
                      <Text
                        style={{
                          fontSize: "16px",
                          fontWeight: "bold",
                          minWidth: "20px",
                          textAlign: "center",
                          display: "inline-block",
                        }}
                      >
                        {selectedTickets[ticket.key].count}
                      </Text>
                      <Button
                        type="text"
                        icon={<PlusOutlined />}
                        onClick={() =>
                          updateTicketCount(
                            ticket.key,
                            selectedTickets[ticket.key].count + 1
                          )
                        }
                        style={{
                          border: "1px solid #ff4757",
                          color: "#ff4757",
                          borderRadius: "50%",
                          width: "32px",
                          height: "32px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      />
                    </Space>
                  ) : (
                    <Button
                      type="default"
                      onClick={() => updateTicketCount(ticket.key, 1)}
                      style={{
                        borderColor: "#ff4757",
                        color: "#ff4757",
                        borderRadius: "6px",
                      }}
                    >
                      Add
                    </Button>
                  )}
                </Col>
              </Row>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Content;
