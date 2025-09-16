export const About = () => `
    <div style="min-height: 100vh; background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%); padding: 2rem 1rem;">
        <!-- Hero Section -->
        <section style="max-width: 1200px; margin: 0 auto; padding: 4rem 1rem; text-align: center;">
            <h1 style="font-size: 3rem; font-weight: 800; color: #2d3748; margin-bottom: 1.5rem;">
                About <span style="color: #4CAF50;">Our Company</span>
            </h1>
            <p style="font-size: 1.25rem; color: #4a5568; max-width: 800px; margin: 0 auto 3rem; line-height: 1.6;">
                We're a passionate team dedicated to building innovative web solutions that make a difference.
            </p>
        </section>

        <!-- Our Story -->
        <section style="max-width: 1000px; margin: 0 auto 6rem; padding: 0 1rem;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; margin-bottom: 6rem;">
                <div>
                    <h2 style="font-size: 2.25rem; font-weight: 800; color: #2d3748; margin-bottom: 1.5rem;">
                        Our <span style="color: #4CAF50;">Story</span>
                    </h2>
                    <p style="color: #4a5568; line-height: 1.7; margin-bottom: 1.5rem;">
                        Founded in 2023, our company started as a small team of developers with a shared vision: to create web applications that are not only functional but also delightful to use.
                    </p>
                    <p style="color: #4a5568; line-height: 1.7;">
                        What began as a passion project has grown into a full-fledged development studio, but our commitment to quality and innovation remains unchanged.
                    </p>
                </div>
                <div style="background: white; border-radius: 16px; padding: 2rem; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02);">
                    <div style="height: 300px; background: #e6f7ed; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #4CAF50; font-size: 1.5rem; font-weight: 600;">
                        Our Journey
                    </div>
                </div>
            </div>

            <!-- Our Mission -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; margin-bottom: 6rem;">
                <div style="order: 2;">
                    <h2 style="font-size: 2.25rem; font-weight: 800; color: #2d3748; margin-bottom: 1.5rem;">
                        Our <span style="color: #4CAF50;">Mission</span>
                    </h2>
                    <p style="color: #4a5568; line-height: 1.7; margin-bottom: 1.5rem;">
                        We believe in creating technology that empowers people and businesses to achieve more. Our mission is to deliver exceptional web experiences that drive results.
                    </p>
                    <ul style="list-style: none; padding: 0; margin: 0 0 1.5rem 0;">
                        <li style="display: flex; align-items: flex-start; margin-bottom: 0.75rem;">
                            <svg style="width: 1.5rem; height: 1.5rem; color: #4CAF50; margin-right: 0.75rem; flex-shrink: 0;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span style="color: #4a5568;">Deliver exceptional user experiences</span>
                        </li>
                        <li style="display: flex; align-items: flex-start; margin-bottom: 0.75rem;">
                            <svg style="width: 1.5rem; height: 1.5rem; color: #4CAF50; margin-right: 0.75rem; flex-shrink: 0;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span style="color: #4a5568;">Push the boundaries of web technology</span>
                        </li>
                        <li style="display: flex; align-items: flex-start;">
                            <svg style="width: 1.5rem; height: 1.5rem; color: #4CAF50; margin-right: 0.75rem; flex-shrink: 0;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span style="color: #4a5568;">Make a positive impact on our community</span>
                        </li>
                    </ul>
                </div>
                <div style="order: 1;">
                    <div style="height: 100%; background: white; border-radius: 16px; padding: 2rem; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02);">
                        <div style="height: 300px; background: #f0fdf4; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #4CAF50; font-size: 1.5rem; font-weight: 600;">
                            Our Values
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Team Section -->
        <section style="max-width: 1200px; margin: 0 auto 6rem; padding: 0 1rem;">
            <div style="text-align: center; margin-bottom: 4rem;">
                <h2 style="font-size: 2.25rem; font-weight: 800; color: #2d3748; margin-bottom: 1rem;">
                    Meet Our <span style="color: #4CAF50;">Team</span>
                </h2>
                <p style="font-size: 1.125rem; color: #4a5568; max-width: 700px; margin: 0 auto;">
                    We're a diverse group of passionate individuals who love what we do and are committed to excellence.
                </p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem;">
                <!-- Team Member 1 -->
                <div style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02); transition: transform 0.3s;" onmouseover="this.style.transform='translateY(-8px)'" onmouseout="this.style.transform='translateY(0)'">
                    <div style="height: 280px; background: #e6f7ed; display: flex; align-items: center; justify-content: center;">
                        <div style="width: 150px; height: 150px; background: #4CAF50; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 3rem; font-weight: bold;">JD</div>
                    </div>
                    <div style="padding: 1.5rem; text-align: center;">
                        <h3 style="font-size: 1.25rem; font-weight: 700; color: #2d3748; margin-bottom: 0.5rem;">John Doe</h3>
                        <p style="color: #4CAF50; font-weight: 600; margin-bottom: 1rem;">Founder & Lead Developer</p>
                        <p style="color: #4a5568; line-height: 1.6; margin-bottom: 1.5rem;">10+ years of experience in full-stack development and system architecture.</p>
                        <div style="display: flex; justify-content: center; gap: 1rem;">
                            <a href="#" style="color: #4a5568; transition: color 0.3s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#4a5568'">
                                <svg style="width: 1.5rem; height: 1.5rem;" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
                                </svg>
                            </a>
                            <a href="#" style="color: #4a5568; transition: color 0.3s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#4a5568'">
                                <svg style="width: 1.5rem; height: 1.5rem;" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.496-1.1-1.108 0-.612.492-1.108 1.1-1.108s1.1.496 1.1 1.108c0 .612-.493 1.108-1.1 1.108zm8 6.891h-1.706v-3.556c0-.976-.017-2.229-1.359-2.229-1.358 0-1.567 1.061-1.567 2.156v3.629h-1.69v-7.28h1.627v1.027h.024c.31-.588 1.069-1.207 2.2-1.207 2.35 0 2.785 1.547 2.785 3.557v3.903z"/>
                                </svg>
                            </a>
                            <a href="#" style="color: #4a5568; transition: color 0.3s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#4a5568'">
                                <svg style="width: 1.5rem; height: 1.5rem;" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Team Member 2 -->
                <div style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02); transition: transform 0.3s;" onmouseover="this.style.transform='translateY(-8px)'" onmouseout="this.style.transform='translateY(0)'">
                    <div style="height: 280px; background: #f0fdf4; display: flex; align-items: center; justify-content: center;">
                        <div style="width: 150px; height: 150px; background: #4CAF50; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 3rem; font-weight: bold;">JS</div>
                    </div>
                    <div style="padding: 1.5rem; text-align: center;">
                        <h3 style="font-size: 1.25rem; font-weight: 700; color: #2d3748; margin-bottom: 0.5rem;">Jane Smith</h3>
                        <p style="color: #4CAF50; font-weight: 600; margin-bottom: 1rem;">UI/UX Designer</p>
                        <p style="color: #4a5568; line-height: 1.6; margin-bottom: 1.5rem;">Passionate about creating beautiful, intuitive user experiences that people love.</p>
                        <div style="display: flex; justify-content: center; gap: 1rem;">
                            <a href="#" style="color: #4a5568; transition: color 0.3s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#4a5568'">
                                <svg style="width: 1.5rem; height: 1.5rem;" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
                                </svg>
                            </a>
                            <a href="#" style="color: #4a5568; transition: color 0.3s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#4a5568'">
                                <svg style="width: 1.5rem; height: 1.5rem;" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.496-1.1-1.108 0-.612.492-1.108 1.1-1.108s1.1.496 1.1 1.108c0 .612-.493 1.108-1.1 1.108zm8 6.891h-1.706v-3.556c0-.976-.017-2.229-1.359-2.229-1.358 0-1.567 1.061-1.567 2.156v3.629h-1.69v-7.28h1.627v1.027h.024c.31-.588 1.069-1.207 2.2-1.207 2.35 0 2.785 1.547 2.785 3.557v3.903z"/>
                                </svg>
                            </a>
                            <a href="#" style="color: #4a5568; transition: color 0.3s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#4a5568'">
                                <svg style="width: 1.5rem; height: 1.5rem;" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Team Member 3 -->
                <div style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02); transition: transform 0.3s;" onmouseover="this.style.transform='translateY(-8px)'" onmouseout="this.style.transform='translateY(0)'">
                    <div style="height: 280px; background: #e6f7ed; display: flex; align-items: center; justify-content: center;">
                        <div style="width: 150px; height: 150px; background: #4CAF50; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 3rem; font-weight: bold;">MJ</div>
                    </div>
                    <div style="padding: 1.5rem; text-align: center;">
                        <h3 style="font-size: 1.25rem; font-weight: 700; color: #2d3748; margin-bottom: 0.5rem;">Mike Johnson</h3>
                        <p style="color: #4CAF50; font-weight: 600; margin-bottom: 1rem;">Frontend Developer</p>
                        <p style="color: #4a5568; line-height: 1.6; margin-bottom: 1.5rem;">Expert in modern JavaScript frameworks and creating responsive, accessible web applications.</p>
                        <div style="display: flex; justify-content: center; gap: 1rem;">
                            <a href="#" style="color: #4a5568; transition: color 0.3s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#4a5568'">
                                <svg style="width: 1.5rem; height: 1.5rem;" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
                                </svg>
                            </a>
                            <a href="#" style="color: #4a5568; transition: color 0.3s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#4a5568'">
                                <svg style="width: 1.5rem; height: 1.5rem;" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.496-1.1-1.108 0-.612.492-1.108 1.1-1.108s1.1.496 1.1 1.108c0 .612-.493 1.108-1.1 1.108zm8 6.891h-1.706v-3.556c0-.976-.017-2.229-1.359-2.229-1.358 0-1.567 1.061-1.567 2.156v3.629h-1.69v-7.28h1.627v1.027h.024c.31-.588 1.069-1.207 2.2-1.207 2.35 0 2.785 1.547 2.785 3.557v3.903z"/>
                                </svg>
                            </a>
                            <a href="#" style="color: #4a5568; transition: color 0.3s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#4a5568'">
                                <svg style="width: 1.5rem; height: 1.5rem;" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section style="max-width: 1200px; margin: 0 auto; padding: 0 1rem 6rem;">
            <div style="background: #4CAF50; border-radius: 16px; padding: 4rem 2rem; text-align: center; color: white;">
                <h2 style="font-size: 2.25rem; font-weight: 800; margin-bottom: 1.5rem;">Ready to work with us?</h2>
                <p style="font-size: 1.25rem; margin-bottom: 2.5rem; opacity: 0.9; max-width: 700px; margin-left: auto; margin-right: auto;">
                    We're always looking for talented individuals to join our team. Check out our open positions or get in touch to discuss how we can work together.
                </p>
                <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                    <a href="/careers" data-route style="padding: 0.75rem 2rem; background: white; color: #4CAF50; border-radius: 8px; text-decoration: none; font-weight: 600; transition: all 0.3s; display: inline-block;" onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 10px 15px -3px rgba(0, 0, 0, 0.1)'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none'">
                        View Open Positions
                    </a>
                    <a href="/contact" data-route style="padding: 0.75rem 2rem; border: 2px solid white; color: white; border-radius: 8px; text-decoration: none; font-weight: 600; transition: all 0.3s; display: inline-block;" onmouseover="this.style.background='rgba(255,255,255,0.1)'; this.style.transform='translateY(-2px)'" onmouseout="this.style.background='transparent'; this.style.transform='translateY(0)'">
                        Contact Us
                    </a>
                </div>
            </div>
        </section>
    </div>
`;
