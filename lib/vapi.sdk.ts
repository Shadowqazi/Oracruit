import Vapi from '@vapi-ai/web';
if (!process.env.NEXT_PUBLIC_VAPI_PUBLIC_API_KEY) {
  throw new Error('VAPI API key is not set in NEXT_PUBLIC_VAPI_PUBLIC_API_KEY');
}
const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_PUBLIC_API_KEY!);

export default vapi;
