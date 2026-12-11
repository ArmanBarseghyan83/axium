
import './about.css';

import framing from '../../assets/framing.png';
import foundation from '../../assets/foundation.png';
import concrete from '../../assets/concrete.png';

const About = () => {
    return (
        <section id="about">

            {/* HERO */}
            <div className="about-hero">
                <div className="about-hero-content" data-aos="fade-in">
                    <div className="about-label">
                        ABOUT AXIUM
                    </div>

                    <h1>Who <span>We Are</span></h1>

                    <p>
                        A Los Angeles-based general contracting company
                        built on quality, integrity, and lasting results.
                    </p>
                </div>
            </div>

            {/* OUR STORY */}
            <div className="about-story">

                <div className="about-story-text" data-aos="fade-right">
                    <div className="about-label">
                        OUR STORY
                    </div>

                    <h2>Building More Than Structures</h2>

                    <p>
                        AXIUM General Contracting was founded with a
                        simple goal: to deliver high-quality construction
                        services with professionalism, transparency,
                        and a commitment to our clients. Our focus is on
                        residential and commercial construction
                        throughout Los Angeles, with an emphasis on
                        craftsmanship, safety, and long-term value.
                    </p>
                </div>

                <div className="about-features" data-aos="fade-left">

                    <div className="about-feature">
                        <span className="about-feature-icon">✓</span>
                        <div>
                            <h3>Professional Construction</h3>
                            <p>Committed to high standards</p>
                        </div>
                    </div>

                    <div className="about-feature">
                        <span className="about-feature-icon">✓</span>
                        <div>
                            <h3>Client-Focused</h3>
                            <p>Clear communication and reliable service</p>
                        </div>
                    </div>

                    <div className="about-feature">
                        <span className="about-feature-icon">✓</span>
                        <div>
                            <h3>Quality-Driven</h3>
                            <p>Built to code, built to last</p>
                        </div>
                    </div>

                </div>
            </div>

            {/* CONSTRUCTION GALLERY */}
            <div className="about-gallery">

                <div className="about-gallery-card" data-aos="fade-in">
                    <img src={framing} alt="Wood framing" />
                    <div className="about-gallery-caption">
                        FRAMING
                    </div>
                </div>

                <div className="about-gallery-card" data-aos="fade-in">
                    <img src={foundation} alt="Rebar and foundation" />
                    <div className="about-gallery-caption">
                        REBAR &amp; FOUNDATION
                    </div>
                </div>

                <div className="about-gallery-card" data-aos="fade-in">
                    <img src={concrete} alt="Concrete work" />
                    <div className="about-gallery-caption">
                        CONCRETE WORK
                    </div>
                </div>

            </div>

            {/* OUR TEAM AND VALUES */}
            <div className="about-team">

                <div className="about-team-text" data-aos="fade-right">
                    <div className="about-label">
                        OUR TEAM
                    </div>

                    <h2>Experienced. Reliable. Hands-On.</h2>

                    <p>
                        Our approach combines hands-on construction,
                        attention to detail, and a commitment to
                        delivering projects that meet high standards.
                    </p>
                </div>

                <div className="about-values" data-aos="fade-in">
                    <div className="about-label">
                        OUR VALUES
                    </div>

                    <ul>
                        <li>Integrity in every project</li>
                        <li>Quality workmanship</li>
                        <li>Strong client relationships</li>
                    </ul>
                </div>

            </div>

        </section>
    );
};

export default About;

