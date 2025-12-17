const userModel = require("../models/user.model");

const JWT_SECRET = process.env.MONGO_URL || "JWT_SECRET";

async function register(req, res, next) {
  try {
    const { userName, email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (user) {
      res.status(400).json({ message: "User already exists" });
    }

    const userData = new userModel({
      userName,
      email,
      password,
    });

    await userData.save();

    res
      .status(201)
      .json({ message: "User registered successfully", data: userData });
  } catch (error) {
    console.log(error);
  }
}

async function login(req, res, nex) {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email }).lean();

    if (!user) {
      res
        .status(404)
        .json({ message: "User not found! Please register first." });
    }

    const passwordIsValid = await bcrypt.compare(password, user.passwod);

    if (!passwordIsValid) {
      return res.status(401).json({
        accessToken: null,
        message: "Invalid Password!",
      });
    }

    const token = jwt.sign({ id: user.id }, JWT_SECRET, {
      expiresIn: 86400,
    });

    res.status(200).json({
      message: "Login successful",
      data: {
        token: token,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = { register, login };
