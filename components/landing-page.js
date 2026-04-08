"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import SequenceCanvas from "./sequence-canvas";

const navItems = [
  { label: "Mərkəz", href: "#experience" },
  { label: "Qalereya", href: "#gallery" },
  { label: "Haqqımızda", href: "#about" },
  { label: "Əlaqə", href: "#contact" },
];

const galleryItems = [
  {
    src: "/gallery/gscphoto2.jpg",
    title: "Açıq hava zolaqları",
    copy: "Dağ mənzərəsi ilə tamamlanan peşəkar atıcılıq mühiti.",
    span: "wide",
  },
  {
    src: "/gallery/gscphoto3.jpg",
    title: "Dəqiqlik təcrübəsi",
    copy: "Fokus, intizam və yüksək standartlarla qurulan atış ritmi.",
    span: "tall",
  },
  {
    src: "/gallery/gscphoto4.jpeg",
    title: "Peşəkar yönləndirmə",
    copy: "Yeni başlayanlardan təcrübəli iştirakçılara qədər dəstək.",
    span: "compact",
  },
  {
    src: "/gallery/gscphoto5.jpeg",
    title: "Klub atmosferi",
    copy: "Rahatlıq, təhlükəsizlik və premium xidmət bir arada.",
    span: "compact",
  },
  {
    src: "/gallery/gscphoto6.jpeg",
    title: "Müasir infrastruktur",
    copy: "Hər detal performans və təhlükəsizlik üçün düşünülüb.",
    span: "tall",
  },
  {
    src: "/gallery/gscphoto7.jpeg",
    title: "Fərdi təcrübə",
    copy: "Şəxsi yanaşma və seçilmiş xidmət keyfiyyəti ilə.",
    span: "compact",
  },
  {
    src: "/gallery/gscphoto8.jpeg",
    title: "Seçilmiş məkan",
    copy: "Təbiət və atıcılıq mədəniyyətinin xüsusi görüş nöqtəsi.",
    span: "compact",
  },
  {
    src: "/gallery/gscphoto9.jpeg",
    title: "Yaddaqalan anlar",
    copy: "Hər baxışda premium təcrübəni hiss etdirən vizual təqdimat.",
    span: "wide",
  },
];

const contactItems = [
  {
    label: "Məkan",
    value: "Qəbələ, Azərbaycan",
    meta: "Təbiət qoynunda yerləşən premium atıcılıq mərkəzi.",
  },
  {
    label: "Telefon",
    value: "+994 50 000 00 00",
    meta: "Rezervasiya, tədbirlər və fərdi müraciətlər üçün.",
  },
  {
    label: "E-poçt",
    value: "hello@gabalashootingclub.az",
    meta: "Korporativ əməkdaşlıq və ümumi məlumat üçün.",
  },
  {
    label: "İş saatları",
    value: "Hər gün 10:00 - 19:00",
    meta: "Öncədən rezervasiya ilə xüsusi sessiyalar mümkündür.",
  },
];

function StoryBlock({
  progress,
  range,
  align,
  eyebrow,
  title,
  body,
  className = "",
}) {
  const opacity = useTransform(
    progress,
    [range[0], range[1], range[2], range[3]],
    [0, 1, 1, 0]
  );
  const y = useTransform(
    progress,
    [range[0], range[1], range[2], range[3]],
    [48, 0, 0, -32]
  );
  const xValues =
    align === "left" ? [-28, 0, 0, -12] : align === "right" ? [28, 0, 0, 12] : [0, 0, 0, 0];
  const x = useTransform(progress, [range[0], range[1], range[2], range[3]], xValues);

  return (
    <motion.div style={{ opacity, x, y }} className={`storyBlock ${align} ${className}`}>
      {eyebrow ? <span className="storyEyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {body?.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </motion.div>
  );
}

function Navbar({ progress }) {
  const opacity = useTransform(progress, [0, 0.03, 0.08], [0.62, 0.82, 1]);
  const blur = useTransform(progress, [0, 0.08], [10, 20]);
  const borderOpacity = useTransform(progress, [0, 0.08], [0.18, 0.32]);
  const backdropFilter = useMotionTemplate`blur(${blur}px)`;
  const borderColor = useMotionTemplate`rgba(255,255,255,${borderOpacity})`;

  return (
    <motion.header className="navShell" style={{ opacity, backdropFilter, borderColor }}>
      <div className="navBrand">
        <img
          src="/gscblacklogo.png"
          alt="Gabala Shooting Club"
          width="114"
          height="65"
          className="navLogo"
        />
        <span className="navWordmark">Gabala Shooting Club</span>
      </div>
      <nav className="navLinks" aria-label="Primary">
        {navItems.map((item) => (
          <a href={item.href} key={item.label}>
            {item.label}
          </a>
        ))}
      </nav>
      <a href="#contact" className="ctaButton">
        Bizə qoşul
      </a>
    </motion.header>
  );
}

export default function LandingPage() {
  const scrollyRef = useRef(null);
  const decorRef = useRef(null);
  const galleryRef = useRef(null);
  const [progressValue, setProgressValue] = useState(0);
  const { scrollYProgress } = useScroll({
    target: scrollyRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setProgressValue(latest);
  });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: true,
    });

    let rafId = 0;
    const update = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    lenis.on("scroll", ScrollTrigger.update);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ambientOrb",
        { scale: 0.92, opacity: 0.35 },
        {
          scale: 1.08,
          opacity: 0.72,
          ease: "none",
          scrollTrigger: {
            trigger: scrollyRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
          },
        }
      );

      gsap.fromTo(
        ".heroGrid",
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: scrollyRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        decorRef.current,
        { opacity: 0.16 },
        {
          opacity: 0.34,
          ease: "none",
          scrollTrigger: {
            trigger: scrollyRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.4,
          },
        }
      );
    }, scrollyRef);

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const scrollGalleryBy = (direction) => {
    const rail = galleryRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: direction * Math.min(rail.clientWidth * 0.78, 520),
      behavior: "smooth",
    });
  };

  return (
    <main className="pageShell">
      <Navbar progress={scrollYProgress} />

      <section className="heroIntro">
        <div className="heroGlow heroGlowLeft" />
        <div className="heroGlow heroGlowRight" />
        <p className="introKicker">Dəqiqlik. Fokus. Qələbə.</p>
        <h1>Qəbələdə premium atıcılıq təcrübəsi.</h1>
        <p className="introCopy">
          Gabala Shooting Center təbiət, peşəkarlıq və yüksək xidmət keyfiyyətini bir araya gətirən
          seçilmiş atıcılıq məkanıdır.
        </p>
      </section>

      <section className="scrollySection" ref={scrollyRef} id="experience">
        <div className="stickyStage">
          <div className="ambientOrb ambientOrbLeft" />
          <div className="ambientOrb ambientOrbRight" />
          <div className="heroGrid" ref={decorRef} />
          <SequenceCanvas progress={progressValue} />

          <div className="storyLayer">
            <StoryBlock
              progress={scrollYProgress}
              range={[0.0, 0.04, 0.14, 0.19]}
              align="center"
              eyebrow="Gabala Shooting Center"
              title="Gabala Shooting Center"
              body={[
                "Güc, fokus və qələbə!",
                "Dəqiqlik və sürətin bir araya gəldiyi premium atıcılıq təcrübəsi.",
              ]}
            />

            <StoryBlock
              progress={scrollYProgress}
              range={[0.14, 0.22, 0.37, 0.43]}
              align="left"
              eyebrow="Qəbələdə atıcılıq"
              title="Qəbələdə hədəfini tap!"
              body={[
                "Dağların qoynunda dəqiqlik və peşəkarlıq.",
                "Təbiət və adrenalin burada yaddaqalan təcrübəyə çevrilir.",
              ]}
            />

            <StoryBlock
              progress={scrollYProgress}
              range={[0.4, 0.47, 0.61, 0.68]}
              align="right"
              eyebrow="Peşəkar təcrübə"
              title="Dəqiqliyin zirvəsi"
              body={["Beynəlxalq standartlara uyğun atıcılıq təcrübəsi və müasir infrastruktur."]}
            />

            <StoryBlock
              progress={scrollYProgress}
              range={[0.63, 0.7, 0.82, 0.88]}
              align="left"
              eyebrow="Yeni hədəf"
              title="Hər atış bir addım irəli"
              body={["Dəqiqlik, intizam və güvən burada formalaşır."]}
            />

            <StoryBlock
              progress={scrollYProgress}
              range={[0.84, 0.9, 1.0, 1.0]}
              align="center"
              className="finalBlock"
              eyebrow="Son çağırış"
              title="Hər atış bir hekayədir"
              body={[
                "Təbiət, fokus və adrenalin bir arada.",
                "Gabala Shooting Center ilə seçilmiş təcrübəni kəşf edin.",
              ]}
            />
          </div>

          <motion.div
            className="progressRail"
            style={{
              scaleX: useTransform(scrollYProgress, [0, 1], [0.08, 1]),
            }}
          />
        </div>
      </section>

      <section className="gallerySection" id="gallery">
        <div className="galleryIntro">
          <span>Qalereya</span>
          <h2>Məkanın atmosferini və təcrübənin keyfiyyətini bir baxışda hiss edin.</h2>
          <p>Gabala Shooting Center-in seçilmiş anlarını və premium məkan ruhunu kəşf edin.</p>
        </div>

        <div className="galleryRailWrap">
          <div className="galleryRailHeader">
            <div className="galleryRailHint">Sürüşdür və ya düymələrlə bax</div>
            <div className="galleryControls" aria-label="Gallery controls">
              <button type="button" className="galleryControl" onClick={() => scrollGalleryBy(-1)}>
                Geri
              </button>
              <button type="button" className="galleryControl" onClick={() => scrollGalleryBy(1)}>
                İrəli
              </button>
            </div>
          </div>
          <div className="galleryGrid" ref={galleryRef}>
            {galleryItems.map((item, index) => (
              <motion.article
                key={item.src}
                className={`galleryCard ${item.span}`}
                initial={{ opacity: 0, y: 48, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="galleryMedia">
                  <motion.img
                    src={item.src}
                    alt={item.title}
                    whileInView={{ scale: 1.04 }}
                    initial={{ scale: 1.12 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <div className="galleryOverlay">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="detailsBand" id="about">
        <div className="detailsCard">
          <span>Haqqımızda</span>
          <h2>Gabala Shooting Center dəqiqlik, təhlükəsizlik və yüksək xidmət standartları üzərində qurulub.</h2>
        </div>
        <div className="detailsCard">
          <span>Üstünlüyümüz</span>
          <p>
            Müasir infrastruktur, peşəkar yanaşma və seçilmiş məkan təcrübəsi ilə fərqlənirik.
          </p>
        </div>
      </section>

      <section className="contactSection" id="contact">
        <div className="contactIntro">
          <span>Əlaqə</span>
          <h2>Rezervasiya, korporativ tədbirlər və fərdi təcrübə üçün bizimlə əlaqə saxlayın.</h2>
          <p>
            Səfərinizi əvvəlcədən planlaşdırın, uyğun vaxt seçin və Gabala Shooting Center-də
            premium atıcılıq təcrübəsini yerində yaşayın.
          </p>
        </div>

        <div className="contactGrid">
          <div className="contactPanel contactPanelPrimary">
            <span className="contactKicker">Mərkəz haqqında</span>
            <h3>Gabala Shooting Center</h3>
            <p>
              Qəbələnin təbiəti ilə tamamlanan, peşəkar xidmət və təhlükəsiz atıcılıq mühiti ilə seçilən
              premium shooting mərkəzi.
            </p>
            <div className="contactMetaList">
              {contactItems.map((item) => (
                <div key={item.label} className="contactMetaItem">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                  <p>{item.meta}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="contactPanel">
            <span className="contactKicker">Planlaşdırma</span>
            <h3>Səfərinizi planlayın</h3>
            <ul className="contactChecklist">
              <li>Fərdi sessiya və ya qrup rezervasiyası üçün əvvəlcədən əlaqə saxlayın.</li>
              <li>Korporativ tədbirlər və xüsusi paketlər üçün ayrıca təklif əldə edin.</li>
              <li>VIP qəbul və fərdi xidmət seçimləri əlavə olaraq təşkil oluna bilər.</li>
            </ul>
            <a href="mailto:hello@gabalashootingclub.az" className="contactCta">
              Rezervasiya sorğusu göndər
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
