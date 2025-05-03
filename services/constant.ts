const API_KEY: string = process.env.NEXT_PUBLIC_API_KEY as string;
const AUTH_DOMAIN: string = process.env.NEXT_PUBLIC_AUTH_DOMAIN as string;
const PROJECT_ID: string = process.env.NEXT_PUBLIC_PROJECT_ID as string;
const STORAGE_BUCKET: string = process.env.NEXT_PUBLIC_STORAGE_BUCKET as string;
const MESSAGING_SENDER_ID: string = process.env.NEXT_PUBLIC_MESSAGING_SENDER_ID as string;
const APP_ID: string = process.env.NEXT_PUBLIC_APP_ID as string;
const MEASUREMENT_ID: string = process.env.NEXT_PUBLIC_MEASUREMENT_ID as string;

export {
    API_KEY,
    AUTH_DOMAIN,
    PROJECT_ID,
    STORAGE_BUCKET,
    MESSAGING_SENDER_ID,
    APP_ID,
    MEASUREMENT_ID,
};
