const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const Coder = require("../models/coder.model");
const Manager = require("../models/manager.model");
const { sendVerificationEmail } = require("./email.service");

const registerCoder = async (data) => {
  const existingCoder = await Coder.findOne({ email: data.email });

  if (existingCoder) {
    const error = new Error("Email already exists");
    error.status = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const coder = await Coder.create({
    first_name: data.first_name,
    last_name: data.last_name,
    email: data.email,
    password: hashedPassword,
    avatar: data.avatar || null,
    description: data.description || "",
    score: 0,
    is_verified: false,
  });

  const verificationToken = jwt.sign(
    { id: coder._id, role: "coder" },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  await sendVerificationEmail(coder.email, verificationToken);

  return {
    id: coder._id,
    email: coder.email,
    is_verified: coder.is_verified,
  };
};

const registerManager = async (data) => {
  const existingManager = await Manager.findOne({ email: data.email });

  if (existingManager) {
    const error = new Error("Email already exists");
    error.status = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const manager = await Manager.create({
    first_name: data.first_name,
    last_name: data.last_name,
    email: data.email,
    password: hashedPassword,
    avatar: data.avatar || null,
    is_verified: false,
  });

  const verificationToken = jwt.sign(
    { id: manager._id, role: "manager" },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  await sendVerificationEmail(manager.email, verificationToken);

  return {
    id: manager._id,
    email: manager.email,
    is_verified: manager.is_verified,
  };
};

const loginCoder = async (data) => {
  const coder = await Coder.findOne({ email: data.email });

  if (!coder) {
    const error = new Error("Invalid credentials");
    error.status = 401;
    throw error;
  }

  const passwordMatch = await bcrypt.compare(data.password, coder.password);

  if (!passwordMatch) {
    const error = new Error("Invalid credentials");
    error.status = 401;
    throw error;
  }

  if (!coder.is_verified) {
    const error = new Error("Email not verified");
    error.status = 403;
    throw error;
  }

  const token = jwt.sign(
    {
      id: coder._id,
      email: coder.email,
      role: "coder",
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return {
    token,
    user: {
      id: coder._id,
      email: coder.email,
      role: "coder",
    },
  };
};

const loginManager = async (data) => {
  const manager = await Manager.findOne({ email: data.email });

  if (!manager) {
    const error = new Error("Invalid credentials");
    error.status = 401;
    throw error;
  }

  const passwordMatch = await bcrypt.compare(data.password, manager.password);

  if (!passwordMatch) {
    const error = new Error("Invalid credentials");
    error.status = 401;
    throw error;
  }

  if (!manager.is_verified) {
    const error = new Error("Email not verified");
    error.status = 403;
    throw error;
  }

  const token = jwt.sign(
    {
      id: manager._id,
      email: manager.email,
      role: "manager",
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return {
    token,
    user: {
      id: manager._id,
      email: manager.email,
      role: "manager",
    },
  };
};

const verifyAccount = async (token) => {
  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    const error = new Error("Invalid or expired token");
    error.status = 400;
    throw error;
  }

  let user = null;

  if (decoded.role === "coder") {
    user = await Coder.findById(decoded.id);
  } else if (decoded.role === "manager") {
    user = await Manager.findById(decoded.id);
  }

  if (!user) {
    const error = new Error("User not found");
    error.status = 404;
    throw error;
  }

  user.is_verified = true;
  await user.save();

  return user;
};

module.exports = {
  registerCoder,
  registerManager,
  loginCoder,
  loginManager,
  verifyAccount,
};