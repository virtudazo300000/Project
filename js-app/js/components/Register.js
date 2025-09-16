export const Register = () => `
    <div style="min-height: 100vh; background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%); display: flex; align-items: center; justify-content: center; padding: 2rem 1rem;">
        <div style="max-width: 500px; width: 100%; margin: 0 auto;">
            <!-- Register Card -->
            <div style="background: white; border-radius: 16px; padding: 2.5rem; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02);">
                <div style="text-align: center; margin-bottom: 2rem;">
                    <h1 style="font-size: 1.875rem; font-weight: 800; color: #2d3748; margin-bottom: 1rem;">
                        Create an account
                    </h1>
                    <p style="color: #4a5568;">Join us today and get started</p>
                </div>

                <form id="registerForm" style="display: grid; gap: 1.25rem;">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div>
                            <label for="firstName" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #2d3748; font-size: 0.9375rem;">
                                First name
                            </label>
                            <input 
                                type="text" 
                                id="firstName" 
                                name="firstName" 
                                required 
                                style="width: 100%; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 1rem; transition: all 0.3s;"
                                onfocus="this.style.borderColor='#4CAF50'; this.style.boxShadow='0 0 0 3px rgba(74, 222, 128, 0.2)'"
                                onblur="this.style.borderColor='#e2e8f0'; this.style.boxShadow='none'"
                            >
                        </div>
                        <div>
                            <label for="lastName" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #2d3748; font-size: 0.9375rem;">
                                Last name
                            </label>
                            <input 
                                type="text" 
                                id="lastName" 
                                name="lastName" 
                                required 
                                style="width: 100%; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 1rem; transition: all 0.3s;"
                                onfocus="this.style.borderColor='#4CAF50'; this.style.boxShadow='0 0 0 3px rgba(74, 222, 128, 0.2)'"
                                onblur="this.style.borderColor='#e2e8f0'; this.style.boxShadow='none'"
                            >
                        </div>
                    </div>
                    
                    <div>
                        <label for="email" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #2d3748; font-size: 0.9375rem;">
                            Email address
                        </label>
                        <div style="position: relative;">
                            <div style="position: absolute; left: 0; top: 0; bottom: 0; display: flex; align-items: center; padding-left: 1rem; color: #a0aec0;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                    <polyline points="22,6 12,13 2,6"></polyline>
                                </svg>
                            </div>
                            <input 
                                type="email" 
                                id="registerEmail" 
                                name="email" 
                                required 
                                placeholder="you@example.com"
                                style="width: 100%; padding: 0.75rem 1rem 0.75rem 2.5rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 1rem; transition: all 0.3s;"
                                onfocus="this.style.borderColor='#4CAF50'; this.style.boxShadow='0 0 0 3px rgba(74, 222, 128, 0.2)'"
                                onblur="this.style.borderColor='#e2e8f0'; this.style.boxShadow='none'"
                            >
                        </div>
                    </div>
                    
                    <div>
                        <label for="password" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #2d3748; font-size: 0.9375rem;">
                            Password
                        </label>
                        <div style="position: relative;">
                            <div style="position: absolute; left: 0; top: 0; bottom: 0; display: flex; align-items: center; padding-left: 1rem; color: #a0aec0;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                </svg>
                            </div>
                            <input 
                                type="password" 
                                id="registerPassword" 
                                name="password" 
                                required 
                                placeholder="••••••••"
                                style="width: 100%; padding: 0.75rem 1rem 0.75rem 2.5rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 1rem; transition: all 0.3s;"
                                onfocus="this.style.borderColor='#4CAF50'; this.style.boxShadow='0 0 0 3px rgba(74, 222, 128, 0.2)'"
                                onblur="this.style.borderColor='#e2e8f0'; this.style.boxShadow='none'"
                            >
                            <button 
                                type="button" 
                                id="toggleRegisterPassword" 
                                style="position: absolute; right: 0; top: 0; bottom: 0; padding: 0 1rem; background: none; border: none; color: #a0aec0; cursor: pointer;"
                                aria-label="Toggle password visibility"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                    <circle cx="12" cy="12" r="3"></circle>
                                </svg>
                            </button>
                        </div>
                        <p style="color: #a0aec0; font-size: 0.8125rem; margin-top: 0.5rem;">
                            Must be at least 8 characters
                        </p>
                    </div>
                    
                    <div>
                        <label for="confirmPassword" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #2d3748; font-size: 0.9375rem;">
                            Confirm Password
                        </label>
                        <div style="position: relative;">
                            <div style="position: absolute; left: 0; top: 0; bottom: 0; display: flex; align-items: center; padding-left: 1rem; color: #a0aec0;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                </svg>
                            </div>
                            <input 
                                type="password" 
                                id="confirmPassword" 
                                name="confirmPassword" 
                                required 
                                placeholder="••••••••"
                                style="width: 100%; padding: 0.75rem 1rem 0.75rem 2.5rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 1rem; transition: all 0.3s;"
                                onfocus="this.style.borderColor='#4CAF50'; this.style.boxShadow='0 0 0 3px rgba(74, 222, 128, 0.2)'"
                                onblur="this.style.borderColor='#e2e8f0'; this.style.boxShadow='none'"
                            >
                        </div>
                    </div>
                    
                    <div style="margin: 0.5rem 0 1.5rem;">
                        <div style="display: flex; align-items: flex-start;">
                            <div style="margin-right: 0.75rem; margin-top: 0.25rem;">
                                <input 
                                    type="checkbox" 
                                    id="terms" 
                                    name="terms" 
                                    required
                                    style="width: 1rem; height: 1rem; border: 1px solid #e2e8f0; border-radius: 4px;"
                                >
                            </div>
                            <label for="terms" style="color: #4a5568; font-size: 0.875rem; line-height: 1.5; cursor: pointer;">
                                I agree to the <a href="/terms" data-route style="color: #4CAF50; text-decoration: none; font-weight: 500;"
                                onmouseover="this.style.textDecoration='underline'" 
                                onmouseout="this.style.textDecoration='none'">Terms of Service</a> and <a href="/privacy" data-route style="color: #4CAF50; text-decoration: none; font-weight: 500;"
                                onmouseover="this.style.textDecoration='underline'" 
                                onmouseout="this.style.textDecoration='none'">Privacy Policy</a>
                            </label>
                        </div>
                        
                        <div style="display: flex; align-items: flex-start; margin-top: 0.75rem;">
                            <div style="margin-right: 0.75rem; margin-top: 0.25rem;">
                                <input 
                                    type="checkbox" 
                                    id="newsletter" 
                                    name="newsletter" 
                                    checked
                                    style="width: 1rem; height: 1rem; border: 1px solid #e2e8f0; border-radius: 4px;"
                                >
                            </div>
                            <label for="newsletter" style="color: #4a5568; font-size: 0.875rem; line-height: 1.5; cursor: pointer;">
                                Subscribe to our newsletter for product updates and news
                            </label>
                        </div>
                    </div>
                    
                    <button 
                        type="submit" 
                        style="background: #4CAF50; color: white; font-weight: 600; padding: 0.875rem; border: none; border-radius: 8px; cursor: pointer; font-size: 1rem; transition: all 0.3s;"
                        onmouseover="this.style.backgroundColor='#3d8b40'; this.style.transform='translateY(-2px)'"
                        onmouseout="this.style.backgroundColor='#4CAF50'; this.style.transform='translateY(0)'"
                    >
                        Create account
                    </button>
                    
                    <div style="position: relative; text-align: center; margin: 1.5rem 0;">
                        <div style="height: 1px; background: #e2e8f0; position: relative;">
                            <span style="background: white; padding: 0 1rem; position: relative; top: -0.75rem; color: #a0aec0; font-size: 0.875rem;">
                                Or sign up with
                            </span>
                        </div>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem;
                    ">
                        <button 
                            type="button" 
                            style="display: flex; align-items: center; justify-content: center; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 8px; background: white; cursor: pointer; transition: all 0.3s;"
                            onmouseover="this.style.borderColor='#cbd5e0'; this.style.transform='translateY(-2px)'"
                            onmouseout="this.style.borderColor='#e2e8f0'; this.style.transform='translateY(0)'"
                            aria-label="Sign up with Google"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                            </svg>
                        </button>
                        <button 
                            type="button" 
                            style="display: flex; align-items: center; justify-content: center; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 8px; background: white; cursor: pointer; transition: all 0.3s;"
                            onmouseover="this.style.borderColor='#cbd5e0'; this.style.transform='translateY(-2px)'"
                            onmouseout="this.style.borderColor='#e2e8f0'; this.style.transform='translateY(0)'"
                            aria-label="Sign up with GitHub"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.268 2.75 1.026A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.203 2.394.1 2.647.64.7 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                            </svg>
                        </button>
                        <button 
                            type="button" 
                            style="display: flex; align-items: center; justify-content: center; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 8px; background: white; cursor: pointer; transition: all 0.3s;"
                            onmouseover="this.style.borderColor='#cbd5e0'; this.style.transform='translateY(-2px)'"
                            onmouseout="this.style.borderColor='#e2e8f0'; this.style.transform='translateY(0)'"
                            aria-label="Sign up with Twitter"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="#1DA1F2" xmlns="http://www.w3.org/2000/svg">
                                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.96 4.96 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                            </svg>
                        </button>
                    </div>
                </form>
                
                <div style="text-align: center; margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid #edf2f7;">
                    <p style="color: #4a5568; margin: 0;">
                        Already have an account? 
                        <a href="/login" data-route style="color: #4CAF50; font-weight: 600; text-decoration: none; margin-left: 0.5rem;"
                           onmouseover="this.style.textDecoration='underline'" 
                           onmouseout="this.style.textDecoration='none'">
                            Sign in
                        </a>
                    </p>
                </div>
            </div>
            
            <div style="text-align: center; margin-top: 2rem;">
                <p style="color: #a0aec0; font-size: 0.875rem;">
                    © ${new Date().getFullYear()} Your Company. All rights reserved.
                </p>
            </div>
        </div>
    </div>
    
    <script>
        // Toggle password visibility
        const togglePassword = document.getElementById('toggleRegisterPassword');
        const passwordInput = document.getElementById('registerPassword');
        
        if (togglePassword && passwordInput) {
            togglePassword.addEventListener('click', function() {
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);
                
                // Toggle icon
                const icon = this.querySelector('svg');
                if (type === 'text') {
                    icon.innerHTML = `
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                    `;
                } else {
                    icon.innerHTML = `
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                    `;
                }
            });
        }
        
        // Form submission handling
        document.getElementById('registerForm')?.addEventListener('submit', function(e) {
            e.preventDefault();
            // In a real app, you would validate and submit the form data here
            console.log('Registration form submitted');
            
            // Get form values
            const formData = {
                firstName: document.getElementById('firstName')?.value,
                lastName: document.getElementById('lastName')?.value,
                email: document.getElementById('registerEmail')?.value,
                password: document.getElementById('registerPassword')?.value,
                terms: document.getElementById('terms')?.checked,
                newsletter: document.getElementById('newsletter')?.checked
            };
            
            // Here you would typically send the data to your backend
            // For now, we'll just log it and redirect
            console.log('Form data:', formData);
            
            // Show success message (in a real app, you might want to show this after successful API response)
            alert('Registration successful! Redirecting to login...');
            
            // Redirect to login after a short delay
            setTimeout(() => {
                window.location.href = '/login';
            }, 1500);
        });
        
        // Password strength indicator (optional)
        const passwordInput = document.getElementById('registerPassword');
        if (passwordInput) {
            passwordInput.addEventListener('input', function() {
                // Add password strength checking logic here if needed
                // You could add visual feedback for password strength
            });
        }
    </script>
`;
