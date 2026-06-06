import {config} from "dotenv";

config({
    path:`.env.${process.env.NODE_ENV || 'development'}.local`
    }
);

export const{
    PORT,
    DB_URI, DB_URI_SRV,
    JWT_SECRET,JWT_EXPIRES_IN,
    NODEMAILER_USER,NODEMAILER_PASS,
    QSTASH_URL,QSTASH_TOKEN,QSTASH_CURRENT_SIGNING_KEY, QSTASH_NEXT_SIGNING_KEY,
}=process.env