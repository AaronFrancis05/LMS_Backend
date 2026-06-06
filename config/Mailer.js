import nodemailer from 'nodemailer';
import {NODEMAILER_PASS, NODEMAILER_USER} from "./env.js";

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user:NODEMAILER_USER,
        pass:NODEMAILER_PASS
    }
})
export const sendEmail = async ({
                                    to,
                                    subject,
                                    html,
                                }) => {
    await transporter.sendMail({
        from: `"AFT LMS" <${NODEMAILER_USER}>`,
        to,
        subject,
        html,
    });
};