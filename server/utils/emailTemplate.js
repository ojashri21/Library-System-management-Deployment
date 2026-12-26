export function generateVerificationOtpEmailTemplate(otpCode) {
  return `
    <div style="
      font-family: Arial, sans-serif;
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 10px;
      background-color: #222;
    ">

      <h2 style="color: #fff; text-align: center;">
        Verify Your Email Address
      </h2>

      <p style="font-size: 16px; color: #ccc;">
        Dear User,
      </p>

      <p style="font-size: 16px; color: #ccc;">
        To complete your registration or login, please use the following
        verification code:
      </p>

      <div style="text-align: center; margin: 20px 0;">

        <span style="
          display: inline-block;
          font-size: 24px;
          font-weight: bold;
          color: #000;
          padding: 10px 20px;
          background-color: #fff;
          border-radius: 5px;
          letter-spacing: 5px;
        ">
          ${otpCode}
        </span>

      </div>

      <p style="font-size: 16px; color: #ccc;">
        This code is valid for 15 minutes. Please do not share this code
        with anyone.
      </p>

      <p style="font-size: 16px; color: #ccc;">
        If you did not request this verification code, please ignore this email.
      </p>

      <footer style="
        margin-top: 20px;
        text-align: center;
        font-size: 14px;
        color: #666;
      ">

        <p>
          Thank you,<br>
          <b>Bookworm Team</b>
        </p>

        <p style="font-size: 12px; color: #444;">
          This is an automated message. Please do not reply to this email.
        </p>

      </footer>

    </div>
  `;
}

export function generateForgotPasswordEmailTemplate(resetPasswordUrl) {
    return `
    <div style="
        font-family: Arial, sans-serif;
        max-width: 600px;
        margin: 0 auto;
        padding: 20px;
        background-color: #1a1a1a;
        border: 1px solid #333;
        border-radius: 10px;
    ">

        <h2 style="
            color: #ffffff;
            text-align: center;
        ">
            Reset Your Password
        </h2>

        <p style="
            font-size: 16px;
            color: #cccccc;
        ">
            Dear User,
        </p>

        <p style="
            font-size: 16px;
            color: #cccccc;
            line-height: 1.6;
        ">
            You requested to reset your password.
            Please click the button below to create a new password.
        </p>

        <div style="
            text-align: center;
            margin: 25px 0;
        ">
            <a href="${resetPasswordUrl}"
                style="
                    display: inline-block;
                    padding: 12px 25px;
                    background-color: #007bff;
                    color: #ffffff;
                    font-size: 16px;
                    font-weight: bold;
                    text-decoration: none;
                    border-radius: 5px;
                ">
                Reset Password
            </a>
        </div>

        <p style="
            font-size: 14px;
            color: #cccccc;
        ">
            If you did not request this password reset,
            please ignore this email.
        </p>

        <p style="
            font-size: 14px;
            color: #cccccc;
        ">
            If the button above does not work, copy and paste
            the following link into your browser:
        </p>

        <p style="
            font-size: 14px;
            color: #ffffff;
            word-wrap: break-word;
        ">
            ${resetPasswordUrl}
        </p>

        <footer style="
            margin-top: 25px;
            text-align: center;
            font-size: 14px;
            color: #888888;
        ">
            <p>
                Thank you,<br>
                BookWorm Team
            </p>

            <p style="font-size: 12px; color: #666666;">
                This is an automated message.
                Please do not reply to this email.
            </p>
        </footer>

    </div>
    `;
}