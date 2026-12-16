import type { Metadata } from "next";
import { MotionRelayDocumentsPage } from "../../components/MotionRelayDocumentsPage";
export const metadata: Metadata = { title: "Get Motion Relay | Netherwood Data Partners", description: "Check phone availability and install the Garmin Connect IQ data field.", alternates: { canonical: "/motionrelay/access/" } };
export default function Page() { return <MotionRelayDocumentsPage kind="access" />; }
