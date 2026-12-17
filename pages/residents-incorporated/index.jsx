import { residents } from "@components/ResidentsIncorporated/details";
import ResidentsLayout from "@components/ResidentsIncorporated/ResidentsLayout";
import { Restaurant } from "@components/ResidentsIncorporated/Restaurant";
import React, { useRef, useState } from "react";
import MenuModal from "@components/ResidentsIncorporated/MenuModal";
import FoodSlideshow from "@components/ResidentsIncorporated/FoodSlideshow";
import Head from "next/head";
import HoverImageLink from "@components/ResidentsIncorporated/HoverImageLink";

const ResidentsIncorporated = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  return (
    <ResidentsLayout>
      <Head>
        <link
          rel="preload"
          as="image"
          href="/residents-incorporated/images/thetent/rotating_tent.gif"
        />
        <link
          rel="preload"
          as="image"
          href="/residents-incorporated/images/thetent/the_tent_page_private_enquire.jpg"
        />
        <link
          rel="preload"
          as="image"
          href="/residents-incorporated/images/thetent/the_tent_page_private_enquire_hover.jpg"
        />

        <title>Residents Incorporated</title>
      </Head>
      <Restaurant>
        <div className="nocturn override">
          <img
            className="override-logo"
            src={residents.logo}
            width="100%"
            alt="Residents Incorporated — formerly known as The Tent at the End of the Universe."
          />
          <img
            className="override-logo"
            src="/residents-incorporated/images/thetent/rotating_tent.gif"
            width="100%"
            alt="Animated model of the venue’s interior layout."
          />
          <div className="tent-schedule">
            <img
              src="/residents-incorporated/images/thetent/the_tent_page_schedule.png"
              width="100%"
              alt={`Nightly schedule: ${residents.days}. ${residents.dinner}. ${residents.club}.`}
            />
          </div>
        </div>

        <section
          className="nocturn dining-section"
          aria-labelledby="dining-concept-title"
        >
          <div className="dining-concept">
            <h2 id="dining-concept-title">
              DINING CONCEPT: <span>FUTURIST</span>
            </h2>
            <p>
              OUR MENU IS FUTURIST, REFLECTING A WORLD WHERE FOOD ADAPTS TO
              SURVIVAL, MOOD, AND CULTURE IN THE FACE OF TRANSHUMAN CHANGE AND
              ENVIRONMENTAL UNCERTAINTY; A VISION OF DINING IN FUTURES BOTH
              FRAGILE AND STRANGE.
            </p>
            <p>
              AND YET EVEN AS TOMORROW’S WORLD DRIFTS INTO SHADOW, PEOPLE ARE
              PULLED TOWARD DEEPER ESCAPES, DRAWN TO SENSORIAL AND HYPNOTIC
              EXPERIENCES THAT COME TO DEFINE THE AFTER-DARK SCENES OF THE
              FUTURE.
            </p>
          </div>
          <FoodSlideshow suspended={menuOpen} />
        </section>

        <div className="nocturn override override-buttons-wrapper dinner-actions">
          <div className="row">
            <div className="column">
              <button
                ref={menuButtonRef}
                type="button"
                className="override-button"
                aria-haspopup="dialog"
                onClick={() => setMenuOpen(true)}
              >
                MENU
              </button>
            </div>
            <div className="column">
              <a
                className="override-button"
                href={residents.booking}
                target="_blank"
                rel="noopener noreferrer"
              >
                BOOK DINNER
              </a>
            </div>
          </div>
          <div className="row">
            <div className="column">
              <a
                className="override-button"
                href={residents.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                INSTAGRAM
              </a>
            </div>
            <div className="column">
              <a
                className="override-button"
                href="mailto:yo@residentsincorporated.com"
              >
                CONTACT US
              </a>
            </div>
          </div>
        </div>

        {menuOpen && (
          <MenuModal
            onClose={() => setMenuOpen(false)}
            returnFocusRef={menuButtonRef}
          />
        )}

        <div className="nocturn private-hire">
          <HoverImageLink
            href="mailto:yo@residentsincorporated.com"
            img="/residents-incorporated/images/thetent/the_tent_page_private_enquire.jpg"
            hoverImg="/residents-incorporated/images/thetent/the_tent_page_private_enquire_hover.jpg"
            aspect="2000 / 306"
            ariaLabel="Private hire enquiries — capacity: 36 seated or 50 standing."
          />
        </div>

        <div className="nocturn-wider-section">
          <div className="image-row override-logo tent-gallery">
            <div className="image-column">
              <img
                src="/residents-incorporated/images/thetent/the_tent01.jpg"
                alt="Red-lit dining room viewed through curtains, with glowing globe lamps above the tables."
              />
              <img
                src="/residents-incorporated/images/override/slide09.png"
                alt="Overhead view of colourful plated dishes, rice and vegetables on a wooden table."
              />
              <img
                src="/residents-incorporated/images/thetent/the_tent04.jpg"
                alt="Dining tables beneath glowing yellow globe lamps and a starry fabric canopy, with a bar at the back."
              />
              <img
                src="/residents-incorporated/images/thetent/the_tent09.jpg"
                alt="Blue-lit dining room with green globe lamps and small red table lamps."
              />
              <img
                src="/residents-incorporated/images/thetent/the_tent06.jpg"
                alt="The Doors of Perception book displayed in a glowing eye-shaped wall niche."
              />
            </div>
            <div className="image-column">
              <img
                src="/residents-incorporated/images/thetent/the_tent02.jpg"
                alt="Rows of dining tables and cushioned benches beneath hanging globe lamps and ceiling speakers."
              />
              <img
                className="venue-outside"
                src="/residents-incorporated/images/thetent/venue-outside.png"
                alt="Venue entrance with gold vertical slats beneath the Residents Incorporated sign."
              />
              <img
                src="/residents-incorporated/images/thetent/the_tent03.jpg"
                alt="Small washroom with a stone basin, pendant lamp and illuminated eye artwork above the toilet."
              />
            </div>
          </div>
        </div>

        <div className="nocturn override">
          <img
            src="/residents-incorporated/images/override/override_new_page_bottom.png"
            width="100%"
            alt=""
          />
        </div>

        <footer>
          <address>
            17 Little Portland Street, London W1W 8BP
            <br />
            <a href="tel:+442038487430">020 3848 7430</a>
          </address>
          <p>Operated by Tassen</p>
        </footer>
      </Restaurant>
    </ResidentsLayout>
  );
};

export default ResidentsIncorporated;
