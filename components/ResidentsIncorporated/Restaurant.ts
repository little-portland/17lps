import styled from "styled-components";

export const Restaurant = styled.main`
  .override-button {
    display: block;
    width: 100%;
    background-color: transparent;
    color: #3dcfd6;
    border: 3px solid #3dcfd6;
    padding: 15px 0;
    font-weight: bold;
    text-align: center;
    text-decoration: none;
    font-size: 35px;
    cursor: pointer;
    transition: all 0.3s ease-in-out;
  }

  .override-button:hover {
    background-color: #3dcfd6;
    border: 3px solid #000000;
    color: #000000;
  }

  @media screen and (max-width: 600px) {
    .column {
      flex: 100%;
      max-width: 100%;
    }
  }

  .override-logo {
    margin-top: 30px;
  }
  .override-buttons-wrapper {
    font-family: Helvetica !important;
    font-weight: bold;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: space-between;
    align-items: stretch;
    width: 100%;
    margin: 60px auto !important;
  }
  .override-buttons-wrapper .row {
    display: flex;
    gap: 10px;
    width: 100%;
  }
  .override-buttons-wrapper .column {
    flex: 1;
  }
  .nocturn {
    width: 50%;
    margin: 20px auto 0;
  }
  .nocturn-wider-section {
    width: 80%;
    margin: 0 auto;
  }
  .column {
    width: 50%;
  }
  .column a {
    cursor: pointer !important;
  }
  .image-row {
    display: flex;
    flex-wrap: wrap;
    padding: 0 4px;
  }
  .image-column {
    flex: 50%;
    max-width: 50%;
    padding: 0 4px;
  }
  .image-column img {
    margin-top: 8px;
    vertical-align: middle;
    width: 100%;
    border: 2px solid rgb(61, 207, 214);
  }
  @media (max-width: 768px) {
    .override-buttons-wrapper {
      flex-direction: column;
      gap: 15px;
      margin: 25px auto !important;
    }
    .override-buttons-wrapper .row {
      flex-direction: column;
      gap: 15px;
    }
    .nocturn {
      margin-top: 30px;
      width: 90%;
    }
    .nocturn-wider-section {
      width: 90%;
    }
    .column {
      width: 100% !important;
    }
    .override-button {
      font-size: 15px !important;
    }
    .image-column {
      flex: 100%;
      max-width: 100%;
    }
  }
  & {
    --tent-section-gap: 60px;
  }
  /* The current 2025 × 475 asset has blank rows below its bottom rule. */
  .tent-schedule {
    aspect-ratio: 2025 / 415;
    overflow: hidden;
  }
  .tent-schedule img {
    display: block;
    width: 100%;
    height: auto;
  }
  .override-buttons-wrapper.dinner-actions {
    margin-top: var(--tent-section-gap) !important;
    margin-bottom: 0 !important;
    gap: 10px;
  }
  /* Double the desktop visible gap, accounting for heading font leading
   and the schedule's cropped bottom rule; retain mobile spacing. */
  .nocturn.dining-section {
    margin-top: clamp(64px, calc(1.68vw + 46.8px), 71px);
  }
  @media (max-width: 768px) {
    .nocturn.dining-section {
      margin-top: 33px;
    }
  }
  @media (max-width: 360px) {
    .nocturn.dining-section {
      margin-top: 31px;
    }
  }
  .dining-concept {
    font-family: Helvetica, sans-serif;
    text-align: center;
    color: #fff;
    margin-bottom: var(--tent-section-gap);
  }
  .dining-concept h2 {
    color: #f57658;
    font-size: clamp(22px, 2.5vw, 35px);
    line-height: 1.2;
    margin-bottom: 24px;
  }
  .dining-concept h2 span {
    color: #3dcfd6;
  }
  .dining-concept p {
    max-width: 62ch;
    margin: 0 auto;
    font-size: clamp(18px, 1.68vw, 24px);
    line-height: 1.6;
  }
  .dining-concept p + p {
    margin-top: 20px;
  }
  .dinner-actions .row {
    flex-direction: row;
  }
  .dinner-actions .column {
    min-width: 0;
    flex: 1;
    max-width: none;
    width: auto !important;
  }
  .dinner-actions .override-button {
    font-family: Helvetica, sans-serif;
    font-size: clamp(14px, 2.4vw, 35px);
    font-weight: bold;
    line-height: 1.2;
    padding: 15px 4px;
    border: 3px solid #3dcfd6;
    border-radius: 0;
    appearance: none;
    opacity: 1;
  }
  .dinner-actions .override-button:hover {
    border-color: #000;
  }
  .dinner-actions button:disabled {
    cursor: default;
  }
  .dinner-actions .override-button:focus-visible {
    outline: 2px solid white;
    outline-offset: 4px;
  }
  @media (prefers-reduced-motion: reduce) {
    .dinner-actions .override-button {
      transition: none;
    }
  }
  .nocturn.private-hire {
    margin-top: var(--tent-section-gap);
  }
  /* Gallery images already contribute an 8px top margin. */
  .image-row.tent-gallery {
    margin-top: calc(var(--tent-section-gap) - 8px);
  }
  .tent-gallery .image-column img {
    display: block;
    width: 100%;
    height: auto;
  }
  @media (min-width: 769px) {
    /* Height/width sums from the original image dimensions:
     left: 667/1000 + 1167/2000 + 667/1000 + 862/999 + 559/1000
     right: 667/1000 + 1024/1536 + 1500/1000.
     For column width C, height = sum * (C - 12px) + count * 12px:
     8px column padding, 4px image borders, 8px top gap per image.
     Solve H_left = H_right with C_left + C_right = row inner width. */
    .tent-gallery {
      --gallery-left-width: calc(45.903986901592% - 2.904837172715px);
    }
    .tent-gallery > .image-column:first-child {
      flex: 0 0 var(--gallery-left-width);
      max-width: var(--gallery-left-width);
    }
    .tent-gallery > .image-column:last-child {
      flex: 0 0 calc(100% - var(--gallery-left-width));
      max-width: calc(100% - var(--gallery-left-width));
    }
  }
  @media (max-width: 768px) {
    & {
      --tent-section-gap: 30px;
    }
  }

  footer {
    color: #3dcfd6;
    text-align: center;
    font: 400 14px / 1.3 Helvetica, sans-serif;
    padding: 0 5% var(--tent-section-gap);
  }
  footer a {
    color: inherit;
  }
  footer p {
    margin-top: 8px;
    font-size: 12px;
  }
`;
