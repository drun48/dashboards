import { navigation } from "@/shared/config/navigation";
import Link from "next/link";

export function Sidebar() {
  return (
    <>
      {navigation.map(({ icon: Icon, title, link }) => {
        return (
          <Link key={link} href={link}>
            <Icon />
            <p>{title}</p>
          </Link>
        );
      })}
    </>
  );
}
