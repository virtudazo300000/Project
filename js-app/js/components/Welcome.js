export const Welcome = () => `
    <div style="min-height: 100vh; background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%); padding: 2rem 1rem;">
        <!-- Header with Navigation -->
        <header style="max-width: 1200px; margin: 0 auto 3rem; display: flex; justify-content: space-between; align-items: center; padding: 1rem 0;">
            <div style="font-size: 1.5rem; font-weight: bold; color: #2d3748;">
                <span style="color: #4CAF50;">JS</span> App
            </div>
            <nav>
                <a href="/home" data-route style="margin-left: 1.5rem; color: #4a5568; text-decoration: none; font-weight: 500; transition: color 0.3s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#4a5568'">Home</a>
                <a href="/login" data-route style="margin-left: 1.5rem; color: #4a5568; text-decoration: none; font-weight: 500; transition: color 0.3s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#4a5568'">Login</a>
                <a href="/register" data-route style="margin-left: 1.5rem; padding: 0.5rem 1.5rem; background: #4CAF50; color: white; border-radius: 5px; text-decoration: none; font-weight: 500; transition: background 0.3s;" onmouseover="this.style.background='#3e8e41'" onmouseout="this.style.background='#4CAF50'">Get Started</a>
            </nav>
        </header>

        <!-- Hero Section -->
        <section style="max-width: 1200px; margin: 0 auto; padding: 4rem 1rem; display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center;">
            <div>
                <h1 style="font-size: 3.5rem; font-weight: 800; line-height: 1.2; color: #2d3748; margin-bottom: 1.5rem;">
                    Build Amazing Web Applications <span style="color: #4CAF50;">with Ease</span>
                </h1>
                <p style="font-size: 1.25rem; color: #4a5568; margin-bottom: 2.5rem; line-height: 1.6;">
                    A modern JavaScript framework for building responsive, high-performance web applications with an intuitive API and powerful features.
                </p>
                <div style="display: flex; gap: 1rem;">
                    <a href="/register" data-route style="padding: 0.75rem 2rem; background: #4CAF50; color: white; border-radius: 5px; text-decoration: none; font-weight: 600; transition: all 0.3s; display: inline-block;" onmouseover="this.style.background='#3e8e41'; this.style.transform='translateY(-2px)'" onmouseout="this.style.background='#4CAF50'; this.style.transform='translateY(0)'">
                        Get Started
                    </a>
                    <a href="/about" data-route style="padding: 0.75rem 2rem; border: 2px solid #4CAF50; color: #4CAF50; border-radius: 5px; text-decoration: none; font-weight: 600; transition: all 0.3s; display: inline-block;" onmouseover="this.style.background='#f0fff4'; this.style.transform='translateY(-2px)'" onmouseout="this.style.background='transparent'; this.style.transform='translateY(0)'">
                        Learn More
                    </a>
                </div>
            </div>
            </div>
            <div style="background: white; border-radius: 15px; padding: 2rem; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);">
                <div style="background: #f0f4f8; border-radius: 8px; padding: 2rem; height: 100%; display: flex; align-items: center; justify-content: center;">
                    <div style="text-align: center;">
                        <div style="width: 120px; height: 120px; background: #4CAF50; border-radius: 50%; margin: 0 auto 1.5rem; display: flex; align-items: center; justify-content: center;">
                            <span style="color: white; font-size: 3rem; font-weight: bold;">JS</span>
                        </div>
                        <h3 style="font-size: 1.5rem; font-weight: 700; color: #2d3748; margin-bottom: 1rem;">Modern Web Development</h3>
                        <p style="color: #4a5568; margin-bottom: 1.5rem;">Experience the power of modern JavaScript with our intuitive framework.</p>
                        <a href="/features" data-route style="color: #4CAF50; font-weight: 600; text-decoration: none; display: inline-flex; align-items: center;">
                            Explore Features
                            <svg style="margin-left: 0.5rem; width: 1.25rem; height: 1.25rem;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Features Grid -->
        <section style="max-width: 1200px; margin: 6rem auto; padding: 0 1rem;">
            <h2 style="text-align: center; font-size: 2.25rem; font-weight: 800; color: #2d3748; margin-bottom: 3rem;">
                Powerful Features
            </h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
                <div style="background: white; border-radius: 10px; padding: 2rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); transition: transform 0.3s;" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <div style="width: 50px; height: 50px; background: #e6f7ed; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
                        <svg style="width: 24px; height: 24px; color: #10b981;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                        </svg>
                    </div>
                    <h3 style="font-size: 1.25rem; font-weight: 700; color: #2d3748; margin-bottom: 0.75rem;">Lightning Fast</h3>
                    <p style="color: #4a5568; line-height: 1.6;">Optimized for performance with minimal overhead and fast rendering.</p>
                </div>

                <div style="background: white; border-radius: 10px; padding: 2rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); transition: transform 0.3s;" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <div style="width: 50px; height: 50px; background: #e6f7ed; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
                        <svg style="width: 24px; height: 24px; color: #10b981;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                        </svg>
                    </div>
                    <h3 style="font-size: 1.25rem; font-weight: 700; color: #2d3748; margin-bottom: 0.75rem;">Secure by Default</h3>
                    <p style="color: #4a5568; line-height: 1.6;">Built-in security features to protect your application from common vulnerabilities.</p>
                </div>

                <div style="background: white; border-radius: 10px; padding: 2rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); transition: transform 0.3s;" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                    <div style="width: 50px; height: 50px; background: #e6f7ed; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
                        <svg style="width: 24px; height: 24px; color: #10b981;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path>
                        </svg>
                    </div>
                    <h3 style="font-size: 1.25rem; font-weight: 700; color: #2d3748; margin-bottom: 0.75rem;">Fully Customizable</h3>
                    <p style="color: #4a5568; line-height: 1.6;">Easily customize every aspect to match your brand and requirements.</p>
                </div>
            </div>
        </section>
    </div>
`;
