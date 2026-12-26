import v from "../sections/v3/v3.module.css";
import c from "./intro.module.css";

/* Large centred statement paragraph straight after a service page hero. */
export default function IntroStatement({ children }: { children: React.ReactNode }) {
  return (
    <section className={`${v.white} ${c.intro}`}>
      <div className={v.wrap}>
        <p className={c.introText}>{children}</p>
      </div>
    </section>
  );
}
