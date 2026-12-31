"use client";

import { useState } from "react";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react";
import MailForm from "./MailForm";

type Props = {
  subject: string;
  text: string;
  className: string;
  shipmentId?: string;
};

export default function MailButton({ subject, text, className, shipmentId }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} className={className}><EnvelopeSimpleIcon />Написать в Gmail</button>
      {open && <MailForm subject={subject} text={text} shipmentId={shipmentId} onClose={() => setOpen(false)} />}
    </>
  );
}
