"use client";

import { useState } from "react";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react";
import type { MailFile } from "./getFiles";
import MailForm from "./MailForm";

type Props = {
  subject: string;
  text: string;
  className: string;
  file?: MailFile;
  label?: string;
};

export default function MailButton({ subject, text, className, file, label = "Написать в Gmail" }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} className={className}><EnvelopeSimpleIcon />{label}</button>
      {open && <MailForm subject={subject} text={text} file={file} onClose={() => setOpen(false)} />}
    </>
  );
}
