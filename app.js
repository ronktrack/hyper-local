const express = require("express");
const { database } = require("./config/database");
const { router: vendorRouter } = require("./routes/vendor.routes");
const { router: authRouter } = require("./routes/auth.routes");
const { router: userRouter } = require("./routes/user.routes");

const PORT = process.env.PORT || 5986;

const app = express();

app.use(express.json());

// app.use("/vendor", vendorRouter);
app.use("/auth", authRouter);
app.use("/user", userRouter);

database();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
