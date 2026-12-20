"use client"
import styles from "./style.module.scss";
import Rounded from "../../common/RoundedButton";
import { useRef } from "react";
import { useScroll, motion, useTransform, MotionValue } from "framer-motion";

const Index: React.FC = () => {
  // Correctly type the ref as RefObject<HTMLDivElement>
  const container = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end end"],
  });

  const x: MotionValue<number> = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 100]
  );

  return (
    <motion.div ref={container} className={styles.contact}>
      <div className={styles.body}>
        <div className={styles.subtitle}>That&apos;s all for now.</div>
        <div className={styles.title}>
          <h2>Got a project in mind?</h2>
          <h2>Let&apos;s Talk</h2>
          <motion.div style={{ x }} className={styles.buttonContainer}>
            <a href="/contact">
              <Rounded backgroundColor="#4f46e5" className={styles.button}>
                <p>Get in touch</p>
              </Rounded>
            </a>
          </motion.div>
        </div>
        <div className={styles.nav}>
          <div className={styles.info}>
            <div>
              <span>
                <h3>Email</h3>
                <p>svdarani21@gmail.com</p>
              </span>
              <span>
                <h3>Location</h3>
                <p>Pallipalayam, Namakkal Dt, TamilNadu.</p>
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Index;
