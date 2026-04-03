const authService = require("../services/auth.service");

const registerCoder = async (req, res, next) => {
  try {
    const result = await authService.registerCoder(req.body);
    res.status(201).json({
      message: "Coder registered successfully. Please verify your email.",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const registerManager = async (req, res, next) => {
  try {
    const result = await authService.registerManager(req.body);
    res.status(201).json({
      message: "Manager registered successfully. Please verify your email.",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const loginCoder = async (req, res, next) => {
  try {
    const result = await authService.loginCoder(req.body);
    res.status(200).json({
      message: "Coder logged in successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const loginManager = async (req, res, next) => {
  try {
    const result = await authService.loginManager(req.body);
    res.status(200).json({
      message: "Manager logged in successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const verifyAccount = async (req, res, next) => {
  try {
    const { token } = req.query;

    await authService.verifyAccount(token);

    res.status(200).send(`
      <html>
        <head>
          <title>Account Verified</title>
        </head>
        <body style="font-family: Arial, sans-serif; padding: 2rem; text-align: center;">
          <h2>✅ Email verified successfully</h2>
          <p>Your account has been verified. You can now <a href="/api/auth/login">log in</a>.</p>
        </body>
      </html>
    `);
  } catch (error) {
    res.status(error.status || 400).send(`
      <html>
        <head>
          <title>Verification Failed</title>
        </head>
        <body style="font-family: Arial, sans-serif; padding: 2rem; text-align: center;">
          <h2>❌ Verification failed</h2>
          <p>${error.message}</p>
        </body>
      </html>
    `);
  }
};

module.exports = {
  registerCoder,
  registerManager,
  loginCoder,
  loginManager,
  verifyAccount,
};