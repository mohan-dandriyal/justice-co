import { contact } from "@/data/template";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Photo } from "@/components/common/Photo";

export function OfficeInfo() {
  const office = contact.office;
  const rows = [
    { Icon: MapPin, label: contact.labels.address, value: office.address },
    {
      Icon: Mail,
      label: contact.labels.email,
      value: office.email,
      href: office.email.endsWith(".example") ? undefined : `mailto:${office.email}`,
    },
    {
      Icon: Phone,
      label: contact.labels.phone,
      value: office.phone,
      href: /\d/.test(office.phone) ? `tel:${office.phone.replace(/[^+\d]/g, "")}` : undefined,
    },
    { Icon: Clock, label: contact.labels.hours, value: office.hours },
  ];

  return (
    <div className="office-info">
      <Photo image={contact.image} className="office-photo" sizes="(max-width: 900px) 92vw, 45vw" />
      <address>
        {rows.map(({ Icon, label, value, href }) => (
          value &&
          <div className="office-row" key={label}>
            <span className="office-icon">
              <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span>
              <small>{label}</small>
              {href ? <a href={href}>{value}</a> : <span>{value}</span>}
            </span>
          </div>
        ))}
      </address>
    </div>
  );
}
