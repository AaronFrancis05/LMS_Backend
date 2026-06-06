export const Verification = (verificationToken) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Verification</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f7fc;font-family:Arial,Helvetica,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f7fc;padding:40px 0;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 12px rgba(0,0,0,0.08);">

                    <!-- Header -->
                    <tr>
                        <td align="center" style="background:#2563eb;padding:30px;">
                            <h1 style="color:#ffffff;margin:0;font-size:28px;">
                                Verify Your Email
                            </h1>
                        </td>
                    </tr>

                    <!-- Content -->
                    <tr>
                        <td style="padding:40px 35px;">
                            <h2 style="color:#1f2937;margin-top:0;">
                                Welcome!
                            </h2>

                            <p style="font-size:16px;line-height:1.7;color:#4b5563;">
                                Thank you for creating an account. To complete your registration,
                                please use the verification code below:
                            </p>

                            <!-- Verification Code -->
                            <div style="text-align:center;margin:35px 0;">
                                <span style="
                                    display:inline-block;
                                    background:#eff6ff;
                                    color:#2563eb;
                                    font-size:32px;
                                    font-weight:bold;
                                    letter-spacing:8px;
                                    padding:18px 35px;
                                    border-radius:10px;
                                    border:2px dashed #2563eb;
                                ">
                                    ${verificationToken}
                                </span>
                            </div>

                            <p style="font-size:15px;color:#6b7280;line-height:1.7;">
                                This verification code will expire in
                                <strong>5 minutes</strong>.
                            </p>

                            <p style="font-size:15px;color:#6b7280;line-height:1.7;">
                                If you did not create this account, you can safely ignore this email.
                            </p>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="
                            background:#f9fafb;
                            padding:20px;
                            text-align:center;
                            border-top:1px solid #e5e7eb;
                        ">
                            <p style="margin:0;font-size:13px;color:#9ca3af;">
                                © ${new Date().getFullYear()} Your Company. All rights reserved.
                            </p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>
</html>
`;