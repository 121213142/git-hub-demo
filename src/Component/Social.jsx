import "./Social.css";
import { useEffect } from "react";
import ScrollReveal from "scrollreveal";

/* hero image */
import ITJOBS from "../assets/ITJOBS.jpg";

/* role images */
import community from "../assets/community.jfif";
import influence from "../assets/influence.jpg";
import marketing from "../assets/marketing.png";
import contentcreator from "../assets/contentcreator.webp";
import mediaAnalyst from "../assets/media analyst.webp";
import graphicdesign from "../assets/graphicdesign.jpg";
import videoeditor from "../assets/videoeditor.jpg";
import editing from "../assets/editing.jpg";
import socialmedia from "../assets/socialmedia.webp";
import strategy from "../assets/strategy.webp";
import content from "../assets/content.png";
import contentcreation from "../assets/contentcreation.png";
import publishing from "../assets/publishing.webp";
import analytics from "../assets/analytics.webp";

const Social = () => {
  useEffect(() => {
  ScrollReveal().reveal(".role-card", {
    duration: 700,
    distance: "50px",
    origin: "bottom",
    easing: "ease-out",
    interval: 120,
    reset: false,
    viewFactor: 0.2,
    cleanup: true,
  });

  // HOW WE WORK - LEFT IMAGE
  ScrollReveal().reveal(".work-left", {
    origin: "left",
    distance: "80px",
    duration: 1000,
    easing: "ease-in-out",
    reset: false,
  });

  // HOW WE WORK - RIGHT IMAGE
  ScrollReveal().reveal(".work-right", {
    origin: "right",
    distance: "80px",
    duration: 1000,
    easing: "ease-in-out",
    reset: false,
  });
}, []);


  return (
    <>
      {/* ================= HERO SECTION (UNCHANGED) ================= */}
      <section
        className="social-hero"
        style={{
          backgroundImage: `url(${ITJOBS})`,
        }}
      >
        <p>Roots helps brands grow their digital presence through strategic
          social media planning and execution.</p>
        
      </section>

      {/* ================= SOCIAL MEDIA ROLES SECTION ================= */}
      <section className="social-section">
        <div className="social-header">
          <h2>Social Media Expertise</h2>
          <p>
            A complete social media team handling strategy, content, growth,
            and engagement.
          </p>
        </div>

        <div className="social-grid">
          <div className="role-card">
            <img src={socialmedia} alt="Social Media Manager" />
            <h3>Social Media Manager</h3>
            <p>Strategy, planning, and overall performance management.
             
            </p>
          </div>

          <div className="role-card">
            <img src={contentcreator} alt="Content Creator" />
            <h3>Content Creator</h3>
            <p>Creating engaging posts, reels, and platform content.</p>
          </div>

          <div className="role-card">
            <img src={graphicdesign} alt="Graphic Designer" />
            <h3>Graphic Designer</h3>
            <p>Designing creatives, banners, and brand visuals.</p>
          </div>

          <div className="role-card">
            <img src={videoeditor} alt="Video Editor" />
            <h3>Video Editor</h3>
            <p>Editing reels, shorts, and promotional videos.</p>
          </div>

          <div className="role-card">
            <img src={marketing} alt="Ads Specialist" />
            <h3>Ads Specialist</h3>
            <p>Managing paid ads and campaign optimization.</p>
          </div>

          <div className="role-card">
            <img src={community} alt="Community Manager" />
            <h3>Community Manager</h3>
            <p>Handling comments, messages, and engagement.</p>
          </div>

          <div className="role-card">
            <img src={mediaAnalyst} alt="Social Media Analyst" />
            <h3>Social Media Analyst</h3>
            <p>Tracking insights, analytics, and reports.</p>
          </div>

          <div className="role-card">
            <img src={influence} alt="Influencer Marketing" />
            <h3>Influencer Marketing</h3>
            <p>Managing influencer collaborations and reach.</p>
          </div>

          <div className="role-card">
            <img src={editing} alt="Content Strategist" />
            <h3>Content Strategist</h3>
            <p>Planning content calendars and growth strategy.</p>
          </div>
        </div>
      </section>

      {/* ================= HOW WE WORK SECTION ================= */}
<section className="how-worker">
  <div className="social-header">
    <h2>How We Work</h2>
    <p>Our structured process to deliver consistent social media growth</p>
  </div>

  {/* STEP 01 */}
  <div className="work-row">
    <div className="work-img work-left">
      <img src={strategy} alt="Strategy & Research" />
    </div>
    <div className="work-content">
      
      <h3>Strategy & Research</h3>
      <p>
        We study your brand, audience, and competitors to build a strong
        foundation before execution.   We begin by deeply understanding your brand, target audience, and competitors.
Our team researches market trends, audience behavior, and platform insights to
build a strong data-backed social media strategy that aligns with your business
objectives.
      </p>
    </div>
  </div>

  {/* STEP 02 */}
  <div className="work-row reverse">
    <div className="work-img work-right">
      <img src={content} alt="Content Planning" />
    </div>
    <div className="work-content">
      
      <h3>Content Planning</h3>
      <p>
        We create a structured content calendar aligned with your business
        goals and platforms. We create a detailed and structured content calendar aligned with your business
goals and platforms.
This includes post formats, reel ideas, captions, hashtags, and publishing
schedules to ensure consistency and maximum engagement.
      </p>
    </div>
  </div>

  {/* STEP 03 */}
  <div className="work-row">
    <div className="work-img work-left">
      <img src={contentcreation} alt="Content Creation" />
    </div>
    <div className="work-content">
      
      <h3>Content Creation</h3>
      <p>
        Our creative team designs high-quality posts, reels, and videos that
        reflect your brand. Our creative team designs high-quality posts, reels, and videos that reflect
   your brand identity.
   From visuals and copywriting to editing and formatting, every piece of content
   is crafted to attract attention and drive engagement.
      </p>
    </div>
  </div>

  {/* STEP 04 */}
  <div className="work-row reverse">
    <div className="work-img work-right">
      <img src={publishing} alt="Publishing & Engagement" />
    </div>
    <div className="work-content">
      
      <h3>Publishing & Engagement</h3>
      <p>
        We publish content at optimal times and actively manage comments,
        messages, and interactions. We publish content at optimal times using proven scheduling strategies.
Our team actively manages comments, messages, and audience interactions to build
a strong and engaged community around your brand.
      </p>
    </div>
  </div>

  {/* STEP 05 */}
  <div className="work-row">
    <div className="work-img work-left">
      <img src={analytics} alt="Analytics & Optimization" />
    </div>
    <div className="work-content">
      
      <h3>Analytics & Optimization</h3>
      <p>
        We track performance, analyze insights, and continuously optimize
        strategies for better results. We track performance through detailed analytics and insights across platforms.
Based on data such as reach, engagement, and conversions, we continuously refine
and optimize strategies to improve results and ROI.
      </p>
    </div>
  </div>
</section>

    </>
  );
};

export default Social;
