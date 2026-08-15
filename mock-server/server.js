const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Maya Collections Server is running!");
});

app.post("/verify-customer", (req, res) => {
    console.log("FULL REQUEST BODY:", req.body);

const { customerName, last4 } = req.body;

console.log("Received customerName:", customerName);
console.log("Received last4:", last4);

    console.log("Received customerName:", customerName);
    console.log("Received last4:", last4);

    if (customerName === "Rahul Sharma" && last4 === "1234") {
        return res.json({
            verified: true,
            customerName: "Rahul Sharma"
        });
    }

    return res.json({
        verified: false
    });
});

app.post("/log-promise-to-pay", (req, res) => {
    const { customerId, amount, paymentDate } = req.body;

    const ptpId = "PTP-" + Math.floor(1000 + Math.random() * 9000);

    return res.json({
        success: true,
        ptpId: ptpId,
        customerId: customerId,
        amount: amount,
        paymentDate: paymentDate,
        message: "Promise to pay recorded successfully."
    });
});
app.post("/send-payment-link", (req, res) => {
    const { customerId, phoneNumber } = req.body;

    const paymentLink = "https://kapture-finance.example/pay/" + customerId;

    return res.json({
        success: true,
        customerId: customerId,
        phoneNumber: phoneNumber,
        paymentLink: paymentLink,
        message: "Payment link sent successfully."
    });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});