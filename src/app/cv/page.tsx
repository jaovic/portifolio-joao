import type { Metadata } from "next";
import CvDocument from "@/components/CvDocument";

export const metadata: Metadata = { title: "CV — João Victor Martins", robots: { index: false } };

export default function CvPage() {
  return <CvDocument locale="pt" />;
}
