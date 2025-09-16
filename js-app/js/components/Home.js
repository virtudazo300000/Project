/**
 * Home Component
 * The main landing page component with hero section and feature highlights
 */

export const Home = () => {
    // Feature data array for better maintainability
    const features = [
        {
            icon: `
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M13 10V3L4 14h7v7l9-11h-7z">
                </path>
            `,
            title: "Lightning Fast",
            description: "Optimized for performance with minimal overhead and fast rendering times that your users will love.",
            link: "/features#fast"
        },
        {
            icon: `
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z">
                </path>
            `,
            title: "Secure by Design",
            description: "Built with security in mind to protect your data and keep your information safe from threats.",
            link: "/features#secure"
        },
        {
            icon: `
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z">
                </path>
            `,
            title: "Responsive Layout",
            description: "Fully responsive design that works perfectly on all devices from mobile phones to large desktop screens.",
            link: "/features#responsive"
        }
    ];

    // Generate feature cards HTML
    const featureCards = features.map((feature, index) => `
        <div class="feature-card" 
             style="background: white; border-radius: 12px; padding: 2rem; 
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
                    transition: transform 0.3s, box-shadow 0.3s;"
             onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';"
             onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'">
            <div style="width: 60px; height: 60px; background: #e6f7ed; border-radius: 12px; 
                        display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
                <svg style="width: 28px; height: 28px; color: #10b981;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    ${feature.icon}
                </svg>
            </div>
            <h3 style="font-size: 1.5rem; font-weight: 700; color: #2d3748; margin-bottom: 1rem;">
                ${feature.title}
            </h3>
            <p style="color: #4a5568; line-height: 1.6; margin-bottom: 1.5rem;">
                ${feature.description}
            </p>
            <a href="${feature.link}" data-route 
               style="color: #4CAF50; font-weight: 600; text-decoration: none; 
                      display: inline-flex; align-items: center; transition: color 0.2s;"
               onmouseover="this.style.color='#3d8b40'"
               onmouseout="this.style.color='#4CAF50'">
                Learn more
                <svg style="margin-left: 0.5rem; width: 1.25rem; height: 1.25rem;" fill="none" 
                     stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                          d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
            </a>
        </div>
    `).join('');

    return `
    <div style="min-height: 100vh; background: linear-gradient(135deg, #f5f7fa 0%, #e6f0f9 100%); padding: 2rem 1rem;">
        <!-- Hero Section -->
        <section style="max-width: 1200px; margin: 2rem auto; padding: 5rem 1rem 3rem; text-align: center;">
            <div style="max-width: 800px; margin: 0 auto;">
                <h1 style="font-size: 3.5rem; font-weight: 800; color: #2d3748; margin-bottom: 1.5rem; line-height: 1.2;">
                    Welcome to <span style="color: #4CAF50;">Our Platform</span>
                </h1>
                <p style="font-size: 1.25rem; color: #4a5568; margin: 0 auto 3rem; line-height: 1.6;">
                    Discover powerful tools and features designed to help you succeed in your projects and business.
                    Build amazing web experiences with our modern, responsive, and user-friendly platform.
                </p>
                <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                    <a href="/get-started" data-route 
                       style="background: #4CAF50; color: white; font-weight: 600; padding: 0.75rem 1.5rem; 
                              border-radius: 8px; text-decoration: none; transition: all 0.3s;"
                       onmouseover="this.style.backgroundColor='#3d8b40'; this.style.transform='translateY(-2px)'"
                       onmouseout="this.style.backgroundColor='#4CAF50'; this.style.transform='translateY(0)'">
                        Get Started
                    </a>
                    <a href="/demo" data-route 
                       style="background: white; color: #4CAF50; font-weight: 600; padding: 0.75rem 1.5rem; 
                              border: 2px solid #4CAF50; border-radius: 8px; text-decoration: none; 
                              transition: all 0.3s;"
                       onmouseover="this.style.backgroundColor='#f0fdf4'; this.style.transform='translateY(-2px)'"
                       onmouseout="this.style.backgroundColor='white'; this.style.transform='translateY(0)'">
                        View Demo
                    </a>
                </div>
            </div>
        </section>

        <!-- Features Section -->
        <section style="max-width: 1200px; margin: 0 auto 6rem; padding: 0 1rem;">
            <div style="text-align: center; margin-bottom: 4rem;">
                <h2 style="font-size: 2.5rem; font-weight: 800; color: #2d3748; margin-bottom: 1rem;">
                    Powerful <span style="color: #4CAF50;">Features</span>
                </h2>
                <p style="color: #4a5568; max-width: 700px; margin: 0 auto; line-height: 1.6; font-size: 1.125rem;">
                    Everything you need to build beautiful, responsive, and high-performance web applications.
                </p>
            </div>
            
            <!-- Features Grid -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
                ${featureCards}
            </div>
            
            <!-- Call to Action -->
            <div style="margin-top: 4rem; text-align: center;">
                <h3 style="font-size: 1.5rem; color: #2d3748; margin-bottom: 1.5rem;">
                    Ready to get started?
                </h3>
                <a href="/pricing" data-route 
                   style="display: inline-block; background: #4CAF50; color: white; font-weight: 600; 
                          padding: 0.75rem 2rem; border-radius: 8px; text-decoration: none; 
                          transition: all 0.3s;"
                   onmouseover="this.style.backgroundColor='#3d8b40'; this.style.transform='translateY(-2px)';"
                   onmouseout="this.style.backgroundColor='#4CAF50'; this.style.transform='translateY(0)';">
                    View Pricing Plans
                </a>
            </div>
        </section>
        
        <!-- Testimonial Section -->
        <section style="background: white; padding: 5rem 1rem; margin-bottom: 4rem; border-radius: 16px;">
            <div style="max-width: 1200px; margin: 0 auto; text-align: center;">
                <h2 style="font-size: 2.5rem; font-weight: 800; color: #2d3748; margin-bottom: 3rem;">
                    Trusted by <span style="color: #4CAF50;">Developers</span> Worldwide
                </h2>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; max-width: 1000px; margin: 0 auto;">
                    <!-- Testimonial 1 -->
                    <div style="background: #f8fafc; border-radius: 12px; padding: 2rem; text-align: left; transition: transform 0.3s;"
                         onmouseover="this.style.transform='translateY(-5px)';"
                         onmouseout="this.style.transform='translateY(0)';">
                        <div style="display: flex; align-items: center; margin-bottom: 1rem;">
                            <div style="width: 50px; height: 50px; background: #e6f7ed; border-radius: 50%; 
                                        display: flex; align-items: center; justify-content: center; margin-right: 1rem;">
                                <span style="color: #4CAF50; font-weight: 700; font-size: 1.25rem;">JD</span>
                            </div>
                            <div>
                                <h4 style="margin: 0; color: #2d3748; font-weight: 600;">John Doe</h4>
                                <p style="margin: 0.25rem 0 0; color: #718096; font-size: 0.875rem;">Senior Developer</p>
                            </div>
                        </div>
                        <p style="color: #4a5568; line-height: 1.6; font-style: italic;">
                            "This platform has completely transformed our development workflow. The performance is outstanding!"
                        </p>
                    </div>
                    
                    <!-- Testimonial 2 -->
                    <div style="background: #f8fafc; border-radius: 12px; padding: 2rem; text-align: left; transition: transform 0.3s;"
                         onmouseover="this.style.transform='translateY(-5px)';"
                         onmouseout="this.style.transform='translateY(0)';">
                        <div style="display: flex; align-items: center; margin-bottom: 1rem;">
                            <div style="width: 50px; height: 50px; background: #e6f7ed; border-radius: 50%; 
                                        display: flex; align-items: center; justify-content: center; margin-right: 1rem;">
                                <span style="color: #4CAF50; font-weight: 700; font-size: 1.25rem;">AS</span>
                            </div>
                            <div>
                                <h4 style="margin: 0; color: #2d3748; font-weight: 600;">Alex Smith</h4>
                                <p style="margin: 0.25rem 0 0; color: #718096; font-size: 0.875rem;">Frontend Lead</p>
                            </div>
                        </div>
                        <p style="color: #4a5568; line-height: 1.6; font-style: italic;">
                            "Incredible developer experience and the performance is unmatched. Our team is more productive than ever."
                        </p>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Final CTA Section -->
        <section style="background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%); 
                        color: white; padding: 5rem 1rem; border-radius: 16px; margin: 0 1rem 4rem;">
            <div style="max-width: 800px; margin: 0 auto; text-align: center;">
                <h2 style="font-size: 2.5rem; font-weight: 800; margin-bottom: 1.5rem;">
                    Ready to Build Something Amazing?
                </h2>
                <p style="font-size: 1.25rem; opacity: 0.9; margin-bottom: 2.5rem; line-height: 1.6;">
                    Join thousands of developers who are already building with our platform.
                </p>
                <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                    <a href="/register" data-route 
                       style="background: white; color: #4CAF50; font-weight: 600; padding: 0.75rem 2rem; 
                              border-radius: 8px; text-decoration: none; transition: all 0.3s;"
                       onmouseover="this.style.transform='translateY(-2px)'; this.boxShadow='0 4px 6px rgba(0, 0, 0, 0.1)';"
                       onmouseout="this.style.transform='translateY(0)'; this.boxShadow='none';">
                        Get Started for Free
                    </a>
                    <a href="/contact" data-route 
                       style="color: white; font-weight: 600; padding: 0.75rem 2rem; border: 2px solid white; 
                              border-radius: 8px; text-decoration: none; transition: all 0.3s;"
                       onmouseover="this.style.backgroundColor='rgba(255, 255, 255, 0.1)'; this.style.transform='translateY(-2px)';"
                       onmouseout="this.style.backgroundColor='transparent'; this.style.transform='translateY(0)';">
                        Contact Sales
                    </a>
                </div>
            </div>
        </section>
    </div>
`;
}
