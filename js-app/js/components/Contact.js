export const Contact = () => `
    <div style="min-height: 100vh; background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%); padding: 2rem 1rem;">
        <!-- Hero Section -->
        <section style="max-width: 800px; margin: 0 auto; padding: 4rem 1rem; text-align: center;">
            <h1 style="font-size: 2.5rem; font-weight: 800; color: #2d3748; margin-bottom: 1.5rem;">
                Contact <span style="color: #4CAF50;">Us</span>
            </h1>
            <p style="font-size: 1.25rem; color: #4a5568; margin-bottom: 3rem; line-height: 1.6;">
                Have questions or want to work together? We'd love to hear from you!
            </p>
        </section>

        <!-- Contact Form -->
        <section style="max-width: 600px; margin: 0 auto 6rem; background: white; border-radius: 12px; padding: 2.5rem; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);">
            <form id="contactForm" style="display: grid; gap: 1.5rem;">
                <div>
                    <label for="name" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #2d3748;">Full Name</label>
                    <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        required 
                        style="width: 100%; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 1rem; transition: border-color 0.3s;"
                        onfocus="this.style.borderColor='#4CAF50'"
                        onblur="this.style.borderColor='#e2e8f0'"
                    >
                </div>
                
                <div>
                    <label for="email" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #2d3748;">Email Address</label>
                    <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        required 
                        style="width: 100%; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 1rem; transition: border-color 0.3s;"
                        onfocus="this.style.borderColor='#4CAF50'"
                        onblur="this.style.borderColor='#e2e8f0'"
                    >
                </div>
                
                <div>
                    <label for="subject" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #2d3748;">Subject</label>
                    <input 
                        type="text" 
                        id="subject" 
                        name="subject" 
                        required 
                        style="width: 100%; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 1rem; transition: border-color 0.3s;"
                        onfocus="this.style.borderColor='#4CAF50'"
                        onblur="this.style.borderColor='#e2e8f0'"
                    >
                </div>
                
                <div>
                    <label for="message" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #2d3748;">Message</label>
                    <textarea 
                        id="message" 
                        name="message" 
                        rows="5" 
                        required 
                        style="width: 100%; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 1rem; resize: vertical; min-height: 150px; transition: border-color 0.3s;"
                        onfocus="this.style.borderColor='#4CAF50'"
                        onblur="this.style.borderColor='#e2e8f0'"
                    ></textarea>
                </div>
                
                <button 
                    type="submit" 
                    style="background: #4CAF50; color: white; font-weight: 600; padding: 0.875rem 2rem; border: none; border-radius: 8px; cursor: pointer; font-size: 1rem; transition: all 0.3s; margin-top: 1rem;"
                    onmouseover="this.style.backgroundColor='#3d8b40'; this.style.transform='translateY(-2px)'"
                    onmouseout="this.style.backgroundColor='#4CAF50'; this.style.transform='translateY(0)'"
                >
                    Send Message
                </button>
            </form>
            
            <div id="formSuccess" style="display: none; margin-top: 2rem; padding: 1rem; background: #e6f7ed; border-radius: 8px; color: #166534; text-align: center;">
                Thank you for your message! We'll get back to you soon.
            </div>
        </section>
        
        <!-- Contact Info -->
        <section style="max-width: 1000px; margin: 0 auto 6rem; padding: 0 1rem;">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; margin-top: 4rem;">
                <div style="text-align: center; padding: 2rem; background: white; border-radius: 12px; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);">
                    <div style="width: 3.5rem; height: 3.5rem; background: #e6f7ed; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; color: #4CAF50;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                    </div>
                    <h3 style="font-size: 1.25rem; font-weight: 700; color: #2d3748; margin-bottom: 0.5rem;">Our Location</h3>
                    <p style="color: #4a5568; line-height: 1.6;">123 Web Street<br>Internet City, IC 12345</p>
                </div>
                
                <div style="text-align: center; padding: 2rem; background: white; border-radius: 12px; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);">
                    <div style="width: 3.5rem; height: 3.5rem; background: #e6f7ed; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; color: #4CAF50;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                        </svg>
                    </div>
                    <h3 style="font-size: 1.25rem; font-weight: 700; color: #2d3748; margin-bottom: 0.5rem;">Call Us</h3>
                    <p style="color: #4a5568; line-height: 1.6;">+1 (555) 123-4567<br>+1 (555) 890-1234</p>
                </div>
                
                <div style="text-align: center; padding: 2rem; background: white; border-radius: 12px; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);">
                    <div style="width: 3.5rem; height: 3.5rem; background: #e6f7ed; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; color: #4CAF50;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                            <polyline points="22,6 12,13 2,6"></polyline>
                        </svg>
                    </div>
                    <h3 style="font-size: 1.25rem; font-weight: 700; color: #2d3748; margin-bottom: 0.5rem;">Email Us</h3>
                    <p style="color: #4a5568; line-height: 1.6;">info@example.com<br>support@example.com</p>
                </div>
            </div>
        </section>
        
        <!-- Map -->
        <section style="max-width: 1200px; margin: 0 auto 6rem; padding: 0 1rem;">
            <div style="height: 400px; background: #e2e8f0; border-radius: 12px; overflow: hidden; position: relative;">
                <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #4a5568; font-size: 1.125rem;">
                    Interactive Map Would Appear Here
                </div>
            </div>
        </section>
    </div>
    
    <script>
        // Form submission handling
        document.getElementById('contactForm')?.addEventListener('submit', function(e) {
            e.preventDefault();
            // In a real app, you would send the form data to a server here
            
            // Show success message
            const form = document.getElementById('contactForm');
            const successMessage = document.getElementById('formSuccess');
            
            if (form && successMessage) {
                form.style.display = 'none';
                successMessage.style.display = 'block';
                
                // Reset form after showing success message
                form.reset();
                
                // After 5 seconds, show the form again (for demo purposes)
                setTimeout(() => {
                    form.style.display = 'grid';
                    successMessage.style.display = 'none';
                }, 5000);
            }
        });
    </script>
`;
