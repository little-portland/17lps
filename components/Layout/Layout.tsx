import { residents } from "@components/ResidentsIncorporated/details";
import React from "react";
import Head from "next/head";
import HoverImageLink from "@components/HoverImageLink";
import { motion } from "framer-motion";

// Components
import Canvas from "@components/Canvas";
import Modal from "@components/UX/Modal";
import MobileButtons from "@components/UX/MobileButtons";

// Hooks
import { useUI } from "@components/UX/context";
import { useLoaded } from "../../store/context";
import useDeviceDetect from "@utils/useDeviceDetect";

// Styles
import { MainStyle } from "./styles";

interface eatDataType {
  image: {
    url: string;
    width: number;
    height: number;
    description: string;
  };
  eMail: string;
  phoneNumber: string;
}

interface IProps {
  main: React.ReactNode;
  eatItem: eatDataType;
  hireItem: eatDataType;
  hideNav?: boolean;
}

type PopupImageProps = {
  src: string;
  alt: string;
};

const PopupImage: React.FC<PopupImageProps> = ({ src, alt }) => {
  return (
    <img
      src={src}
      alt={alt}
      style={{
        display: "block",
        maxWidth: "100%",
        width: "auto",
        height: "auto",
        margin: "0 auto",
        boxSizing: "border-box",
      }}
    />
  );
};

const Layout: React.FC<IProps> = ({
  main,
  eatItem,
  hireItem,
  hideNav = false,
}) => {
  const {
    closeLineup,
    closeMenu,
    displayLineup,
    displayMenu,
    closeHire,
    displayHire,
    displayMobileButtons,
  } = useUI();

  const { canvasState, setCanvasState, isLoaded } = useLoaded();
  const { isMobile } = useDeviceDetect();

  return (
    <>
      <Head>
        <link rel="preload" as="image" href="/images/dance-popup-img.jpg" />
        <link rel="preload" as="image" href="/images/explore_concept.png" />
        <link rel="preload" as="image" href="/images/explore_concept_hover.png" />
        <link rel="preload" as="image" href="/images/step-into-void.png" />
        <link rel="preload" as="image" href="/images/17LPS_Override_scheduleV4.png" />
        <link rel="preload" as="image" href="/images/floorplan_eat_popup.png" />
        <link rel="preload" as="image" href="/images/The_Tent_transition_eat_popup.png" />

        <style>{`
          .eat-note img {
            max-width: 100%;
            height: auto;
            box-sizing: border-box;
          }
        `}</style>
      </Head>

      {canvasState && !isLoaded && <Canvas removeSelf={setCanvasState} />}

      {!hideNav && isMobile && isLoaded && displayMobileButtons ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.1 }}
        >
          <MobileButtons />
        </motion.div>
      ) : null}

      <MainStyle>{main}</MainStyle>

      <Modal open={displayLineup} close={closeLineup} className="dance-modal">
        <div className="eat-note dance-popup">
          <div>
            <div className="cat-wrapper">
              <div className="cat-scroll">
                <h1 className="dance-title">THE CLUB</h1>
                <h2>Open Thursday to Saturday</h2>
                <h3 className="open-time">FROM 10PM</h3>

                <p>
                  Access to the club is for{" "}
                  <strong>Friends of the Club</strong> only.
                </p>

                <p>
                  To apply to become a <strong>Friend of the Club</strong>,{" "}
                  <a href="mailto:friends@little-portland.com?subject=FOC%20Enquiry">
                    email us
                  </a>
                  .
                </p>

                <p>
                  Or you can access the club by{" "}
                  <a
                    href="https://www.little-portland.com/bookings"
                    target="_blank"
                    rel="noreferrer"
                  >
                    booking
                  </a>{" "}
                  a dinner table.
                </p>

                <img src="/images/dance-popup-img.jpg" alt="The Club" />

                <div className="category thu">
                  <h3>
                    Thursday <span className="italic-word">is</span>{" "}
                    <span className="group-item">Underground</span>
                  </h3>

                  <p>
                    Positioned as the weekly opener,{" "}
                    <span className="group-item">Thursday Underground</span>{" "}
                    sets the tone for the entire weekend. A platform for
                    cutting-edge electronic sound that, at its most profound,
                    transcends the boundaries of conventional music,{" "}
                    <span className="group-item">Thursday Underground</span> is
                    an ode to artists at the forefront of the underground
                    electronic movement; a movement followed by a community
                    deeply rooted in its culture.
                  </p>
                </div>

                <div className="category fri">
                  <h3>
                    Friday <span className="italic-word">is</span>{" "}
                    <span className="group-item">Residents</span>
                  </h3>

                  <p>
                    <span className="group-item">Friday Residents</span> stands
                    as a bridge between two worlds. While influenced by both
                    Thursday Underground and Saturday Disco3000, it projects its
                    own vibe and crowd into each. With a focus on club residents
                    in its programming, it maintains a sense of familiarity and
                    community, making{" "}
                    <span className="group-item">Friday Residents</span> the
                    vibrant heartbeat of the weekend.
                  </p>
                </div>

                <div className="category sat">
                  <h3>
                    Saturday <span className="italic-word">is</span>{" "}
                    <span className="group-item">Disco3000</span>
                  </h3>

                  <p>
                    <span className="group-item">Disco3000</span> seeks to
                    capture the spirit of the disco era for the space age.
                    Guided by artists who’ve journeyed across the sonic spectrum
                    time and again, it embraces a soundscape that truly
                    resonates with the soul: diverse, timeless, and filled with
                    uplifting and euphoric elements. These are the sounds of the
                    musically enlightened.{" "}
                    <span className="group-item">Disco3000</span> is how we draw
                    the weekend to a close; a cosmic finale.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        open={displayMenu}
        close={closeMenu}
        email={eatItem.eMail}
        phone={eatItem.phoneNumber}
        link={{
          target: residents.booking,
          title: "reservations",
        }}
        link2={{
          target: residents.menu,
          title: "menu",
        }}
        link3={{
          target: residents.instagram,
          title: "Instagram",
        }}
        link4={{
          title: "Stay connected",
          onClick: () => {
            if (typeof window !== "undefined") {
              (window as any)._klOnsite = (window as any)._klOnsite || [];
              (window as any)._klOnsite.push(["openForm", "TQjH7u"]);
            }
          },
        }}
        className="eat-modal"
      >
        <div className="eat-note">
          <h1>DINING AT</h1>
          <h3 className="header-address venue">17 Little Portland Street</h3>

          <div className="void-text">
            <PopupImage
              src="/images/step-into-void.png"
              alt="Step into the void"
            />
          </div>

          <div className="box-1 box schedule-box">
            <h4>Nightly Schedule</h4>

            <dl className="nightly-schedule">
              <div>
                <dt>OPEN</dt>
                <dd>Thu to Sat</dd>
              </div>
              <div>
                <dt>DINNER &amp; TUNES</dt>
                <dd>From 20:00</dd>
              </div>
              <div>
                <dt>CLUB OPENS</dt>
                <dd>22:00</dd>
              </div>
            </dl>
          </div>

          <div className="box">
            <HoverImageLink
              href="https://www.little-portland.com/food"
              img="/images/explore_concept.png"
              hoverImg="/images/explore_concept_hover.png"
              aspect="1000 / 78"
              ariaLabel="Dinner"
              target="_blank"
            />
            <br />
          </div>

          <div className="box">
            <PopupImage
              src="/images/floorplan_eat_popup.png"
              alt="Dining floorplan"
            />
            <br />
          </div>

          <div className="box-1 box override-boxx food-box">
            <PopupImage src={residents.logo} alt="Residents Incorporated" />

            <p>
              Our menu is futurist, reflecting a world where food adapts to
              survival, mood, and culture in the face of transhuman change and
              environmental uncertainty.
            </p>

            <ul>
              <li className="info">£65pp Set Dinner</li>
              <li className="info">Futurist Menu</li>
              <li className="info">8pm Start</li>
              <li className="info">Club Access Included</li>
            </ul>

            <p className="links">
              <a href={residents.booking} target="_blank" rel="noreferrer">
                [BOOK]
              </a>{" "}
              <a href={residents.menu} target="_blank" rel="noreferrer">
                [MENU]
              </a>{" "}
              <a
                className="explore-link"
                href={residents.page}
                target="_blank"
                rel="noreferrer"
              >
                [EXPLORE RESIDENTS INCORPORATED]
              </a>
            </p>
          </div>

          <div className="box-3 box food-box">
            <div
              className="studio-prelude-logo"
              role="img"
              aria-label="Studio Prelude — Dinner & Tunes. Where the heads dine."
            />

            <p>
              Beneath The Tent, Studio Prelude brings dinner and tunes together
              around one intimate table.
            </p>

            <ul>
              <li className="info">Up to 12 guests</li>
            </ul>

            <p className="links">
              <a href="mailto:eat@little-portland.com">[BOOK]</a>{" "}
              <a
                className="explore-link"
                href="/studioprelude"
                target="_blank"
                rel="noreferrer"
              >
                [EXPLORE STUDIO PRELUDE]
              </a>
            </p>
          </div>
        </div>
      </Modal>

      <Modal
        open={displayHire}
        close={closeHire}
        email={hireItem.eMail}
        className="hire-modal"
      >
        <div className="eat-note">
          <h1>Private Hire</h1>
          <br />

          <PopupImage
            src="/images/hire-page-venue.jpg"
            alt="Private Hire Venue"
          />
          <br />

          <PopupImage
            src="/images/hire-page-chef-tent.jpg"
            alt="Private Hire Chef Tent"
          />
          <br />

          <PopupImage
            src="/images/hire-page-studio.jpg"
            alt="Private Hire Studio"
          />
          <br />

          <PopupImage
            src="/images/hire-page-chef-studio.jpg"
            alt="Private Hire Chef Studio"
          />
        </div>
      </Modal>
    </>
  );
};

export default Layout;