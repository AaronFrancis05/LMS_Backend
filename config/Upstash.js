import { Client } from "@upstash/workflow";
import {QSTASH_TOKEN, QSTASH_URL} from "./env.js";

const WorkFlowClient = new Client({
    baseURL:QSTASH_URL,
    token:QSTASH_TOKEN
})
export default WorkFlowClient;