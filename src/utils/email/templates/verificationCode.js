
export const verificationCodeTemplate = ({ code, minutes = 2 } = {}) => {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Your Verification Code</title></head>
<body style="font-family: Arial, sans-serif;">
  <div style="max-width:600px;margin:auto;background:#fff;border:1px solid #eee;border-radius:8px;padding:24px;">
    <h2 style="margin-top:0;">Confirm your email</h2>
    <p>Use this code to confirm your email:</p>
    <div style="font-size:32px;letter-spacing:6px;font-weight:bold;">${code}</div>
    <p style="color:#555;">This code expires in ${minutes} minutes.</p>
  </div>
</body>
</html>`;
};
