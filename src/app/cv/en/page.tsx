import type { Metadata } from "next";
import CvDocument from "@/components/CvDocument";

export const metadata: Metadata = { title: "Résumé — João Victor Martins", robots: { index: false } };

export default function CvEnPage() {
  return <CvDocument locale="en" />;
}
