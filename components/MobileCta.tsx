import Link from "next/link";
import { site } from "@/lib/config";
import { Icon } from "./Icon";

export function MobileCta() {
  return (
    <nav className="mobile-cta" aria-label="빠른 메뉴">
      <a href={`tel:${site.phones[0].tel}`}><Icon name="phone" />전화</a>
      <Link href="/consult"><Icon name="calendar" />상담 예약</Link>
      <Link href="/apply" className="primary"><Icon name="pen" />수강 신청</Link>
    </nav>
  );
}
